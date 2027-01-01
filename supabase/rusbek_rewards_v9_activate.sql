begin;
do $$ begin
 if (select count(*) from rusbek_marra_private.reward_catalog where kind='word')<>2520
 or (select count(*) from rusbek_marra_private.reward_catalog where kind='grammar')<>600
 or (select count(*) from rusbek_marra_private.reward_catalog where kind='sentence')<>300
 or (select count(distinct deck) from rusbek_marra_private.reward_catalog where kind='word')<>120 then raise exception 'Incomplete Rusbek catalogue'; end if;
end $$;
-- Lock the old reward source for the cutover snapshot. No balances are reset.
lock table public.rusbek_progress in share mode;
insert into rusbek_marra_private.reward_legacy(user_id,old_key)
select p.user_id,e.key from public.rusbek_progress p
cross join lateral jsonb_each(case when jsonb_typeof(p.progress->'earned')='object' then p.progress->'earned' else '{}'::jsonb end)e
where e.value='true'::jsonb on conflict do nothing;
create or replace function rusbek_marra_private.settle(uid uuid,stamp timestamptz)
returns void language plpgsql set search_path='' as $$
declare w rusbek_marra_private.wallet%rowtype; ih bigint; uh bigint; pi bigint; pu bigint; deadline timestamptz; b bigint;
begin
 select * into w from rusbek_marra_private.wallet where user_id=uid for update;
 if not found then return; end if;
 ih:=rusbek_marra_private.hours_due(w.idle_cursor,stamp); uh:=rusbek_marra_private.hours_due(w.usage_cursor,stamp);
 deadline:=w.last_active+interval '72 hours'; b:=w.balance;
 if stamp>=deadline and (w.reset_at is null or w.reset_at<w.last_active) then
   pi:=least(ih,rusbek_marra_private.hours_due(w.idle_cursor,deadline)); pu:=least(uh,rusbek_marra_private.hours_due(w.usage_cursor,deadline));
   b:=least(0,b-pi-pu)-(ih-pi)-(uh-pu); w.reset_at:=stamp; w.reward_epoch:=stamp;
 else b:=b-ih-uh; end if;
 update rusbek_marra_private.wallet set balance=b, idle_cursor=w.idle_cursor+ih*interval '1 hour',
 usage_cursor=w.usage_cursor+uh*interval '1 hour',reset_at=w.reset_at,reward_epoch=w.reward_epoch where user_id=uid;
end $$;
create or replace function rusbek_marra_private.sync(p_device uuid,p_days jsonb,p_purchase uuid,p_amount integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); stamp timestamptz:=clock_timestamp(); today date:=(stamp at time zone 'Asia/Tashkent')::date;
 w rusbek_marra_private.wallet%rowtype; item record; d date; n integer; old_n integer; total integer; earned_count bigint; active_now boolean:=false;
 rowd record; previous date; run integer:=0; best_run integer:=0; curr integer:=0; daily_bonus integer:=0; restored integer:=0; used integer:=0;
 days_json jsonb; history_start date; in_name text; result text:='';
begin
 if uid is null then raise insufficient_privilege; end if;
 if p_device is null or jsonb_typeof(p_days) is distinct from 'object' or octet_length(p_days::text)>5000 then raise invalid_parameter_value; end if;
 if p_purchase is not null and (p_amount is null or p_amount not in (1,3)) then raise invalid_parameter_value; end if;
 select count(*) into earned_count from rusbek_marra_private.reward_legacy where user_id=uid;
 select left(coalesce(nullif(trim(username),''),'Rusbek o‘quvchisi'),40) into in_name from public.profiles where id=uid;
 insert into rusbek_marra_private.wallet(user_id,balance,credited,display_name) values(uid,earned_count*2,earned_count,coalesce(in_name,'Rusbek o‘quvchisi')) on conflict do nothing;
 perform rusbek_marra_private.settle(uid,stamp);
 select * into w from rusbek_marra_private.wallet where user_id=uid for update;
 -- One-time v8 snapshot only. Later client-provided earned flags have no monetary effect.
 w.balance:=w.balance+greatest(0,earned_count-w.credited)*2; w.credited:=greatest(w.credited,earned_count);
 for item in select key,value from jsonb_each_text(p_days) loop
  if item.key !~ '^\d{4}-\d{2}-\d{2}$' or item.value !~ '^\d{1,5}$' then raise invalid_parameter_value; end if;
  d:=item.key::date; n:=item.value::integer;
  if d>today or d<today-62 or n<0 or n>86400 then continue; end if;
  select seconds into old_n from rusbek_marra_private.device_day where user_id=uid and device=p_device and day=d;
  if n<=coalesce(old_n,0) then continue; end if;
  insert into rusbek_marra_private.device_day values(uid,p_device,d,n) on conflict(user_id,device,day) do update set seconds=greatest(rusbek_marra_private.device_day.seconds,excluded.seconds);
  select least(86400,coalesce(sum(seconds),0))::integer into total from rusbek_marra_private.device_day where user_id=uid and day=d;
  if d=today then active_now:=true; end if;
  insert into rusbek_marra_private.day(user_id,day,seconds) values(uid,d,total) on conflict(user_id,day) do update set seconds=greatest(rusbek_marra_private.day.seconds,excluded.seconds);
  if total>=300 then
    update rusbek_marra_private.day set frozen=false where user_id=uid and day=d and frozen returning 1 into restored;
    if found then w.ice:=w.ice+1; end if;
    update rusbek_marra_private.day set rewarded=true where user_id=uid and day=d and not rewarded;
    if found then w.balance:=w.balance+5; end if;
  end if;
 end loop;
 -- Protect only a live streak: one ice for each missed completed day. Never count frozen days as study.
 select min(day) into history_start from rusbek_marra_private.day where user_id=uid and seconds>=300;
 if history_start is not null then
  d:=greatest(w.checked_day+1,history_start);
  while d<today loop
   if not exists(select 1 from rusbek_marra_private.day where user_id=uid and day=d and seconds>=300) and
      exists(select 1 from rusbek_marra_private.day where user_id=uid and day=d-1 and (seconds>=300 or frozen))
      and w.ice>0 then
     insert into rusbek_marra_private.day(user_id,day,frozen) values(uid,d,true)
     on conflict(user_id,day) do update set frozen=true;
     w.ice:=w.ice-1;
   end if;
   d:=d+1;
  end loop;
 end if;
 w.checked_day:=greatest(w.checked_day,today-1);
 if p_purchase is not null then
  if exists(select 1 from rusbek_marra_private.purchase where user_id=uid and request_id=p_purchase) then result:='ok';
  elsif w.balance>=100*p_amount then
   insert into rusbek_marra_private.purchase values(uid,p_purchase,p_amount);w.balance:=w.balance-100*p_amount;w.ice:=w.ice+p_amount;result:='ok';
  else result:='insufficient'; end if;
 end if;
 if active_now then w.last_active:=stamp; w.idle_cursor:=stamp; w.reset_at:=null; end if;
 for rowd in select day,seconds,frozen from rusbek_marra_private.day where user_id=uid and (seconds>=300 or frozen) order by day loop
   if previous is null or rowd.day<>previous+1 then run:=0; end if;
   if rowd.seconds>=300 then run:=run+1; end if;
   best_run:=greatest(best_run,run); previous:=rowd.day;
 end loop;
 if previous>=today-1 then curr:=run; end if;
 select coalesce(sum(seconds),0) into w.seconds from rusbek_marra_private.day where user_id=uid;
 w.streak:=curr; w.best:=greatest(w.best,best_run); w.display_name:=coalesce(in_name,w.display_name);
 update rusbek_marra_private.wallet set balance=w.balance,credited=w.credited,ice=w.ice,last_active=w.last_active,idle_cursor=w.idle_cursor,reset_at=w.reset_at,checked_day=w.checked_day,streak=w.streak,best=w.best,seconds=w.seconds,display_name=w.display_name where user_id=uid;
 select coalesce(jsonb_object_agg(day::text,jsonb_build_object('seconds',seconds,'frozen',frozen)),'{}') into days_json from rusbek_marra_private.day where user_id=uid and day>=today-62;
 return jsonb_build_object('balance',w.balance,'credited',w.credited,'reward_version',9,'ice',w.ice,'streak',w.streak,'best',w.best,'seconds',w.seconds,'active_days',(select count(*) from rusbek_marra_private.day where user_id=uid and seconds>=300),'days',days_json,'today',today,'server_at',stamp,'last_active',w.last_active,'idle_cursor',w.idle_cursor,'usage_cursor',w.usage_cursor,'reset_at',w.reset_at,'purchase',result);
end $$;
-- Same Unicode and ё/е normalization as the Russian exercise checker.
create function rusbek_marra_private.reward_norm(s text)
returns text language sql immutable set search_path='' as $$
 select trim(regexp_replace(translate(lower(normalize(coalesce(s,''),NFC)), 'ё'||chr(8216)||chr(8217)||chr(699)||chr(700)||chr(96), 'е'||repeat(chr(39),5)), '[[:space:]]+', ' ', 'g'))
$$;
create function rusbek_marra_private.reward_sentence_norm(s text)
returns text language sql immutable set search_path='' as $$
 select trim(regexp_replace(regexp_replace(rusbek_marra_private.reward_norm(s),'[.!?,;:«»"„“”]+',' ','g'),'[[:space:]]+',' ','g'))
$$;
create function rusbek_marra_private.reward_claim(p_events jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); e jsonb; c rusbek_marra_private.reward_catalog%rowtype; w rusbek_marra_private.wallet%rowtype; rid uuid; k text; item text; ans text; award text; change int; good boolean; old_paid boolean; n int; seen int; at_ms bigint; stamp timestamptz:=clock_timestamp(); ack jsonb:='[]'; rejected int:=0; duplicate int:=0; processed int:=0; earned_count bigint; a jsonb;
begin
 if uid is null then raise insufficient_privilege; end if;
 if jsonb_typeof(p_events) is distinct from 'array' or jsonb_array_length(p_events)>80 or octet_length(p_events::text)>650000 then raise invalid_parameter_value; end if;
 -- The v8 sync seeds the wallet first; direct callers also preserve the frozen pre-v9 balance.
 select count(*) into earned_count from rusbek_marra_private.reward_legacy where user_id=uid;
 insert into rusbek_marra_private.wallet(user_id,balance,credited,display_name)
 values(uid,earned_count*2,earned_count,coalesce((select left(nullif(trim(username),''),40) from public.profiles where id=uid),'Rusbek o‘quvchisi')) on conflict do nothing;
 perform rusbek_marra_private.settle(uid,stamp);
 select * into w from rusbek_marra_private.wallet where user_id=uid for update;
 w.balance:=w.balance+greatest(0,earned_count-w.credited)*2;w.credited:=greatest(w.credited,earned_count);
 for e in select value from jsonb_array_elements(p_events) loop
  if jsonb_typeof(e) is distinct from 'object' or coalesce(e->>'id','') !~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then rejected:=rejected+1;continue;end if;
  rid:=(e->>'id')::uuid;ack:=ack||jsonb_build_array(rid);
  if exists(select 1 from rusbek_marra_private.reward_events where user_id=uid and event_id=rid) then duplicate:=duplicate+1;continue;end if;
  if coalesce(e->>'at','') !~ '^[0-9]{1,15}$' then rejected:=rejected+1;continue;end if;
  at_ms:=(e->>'at')::bigint;
  if at_ms>extract(epoch from stamp+interval '1 day')*1000 or (w.reward_epoch is not null and at_ms<extract(epoch from w.reward_epoch)*1000) then rejected:=rejected+1;continue;end if;
  k:=e->>'kind';item:=e->>'item';ans:=e->>'answer';old_paid:=false;good:=false;change:=0;
  if k='match' then
   if item is null or jsonb_typeof(e->'pairs') is distinct from 'array' or jsonb_array_length(e->'pairs')>42 then rejected:=rejected+1;continue;end if;
   select count(*) into n from rusbek_marra_private.reward_catalog where deck=item;
   if n<2 or jsonb_array_length(e->'pairs')<>n then rejected:=rejected+1;continue;end if;
   select count(distinct cat.item_id) into seen from jsonb_array_elements(e->'pairs') pair join rusbek_marra_private.reward_catalog cat on cat.item_id=pair->>'item' and cat.deck=item
   where rusbek_marra_private.reward_norm(pair->>'answer')=rusbek_marra_private.reward_norm(cat.answers->>0);
   if seen<>n then rejected:=rejected+1;continue;end if;
   award:=item;change:=least(5,n);
   old_paid:=not exists(select 1 from rusbek_marra_private.reward_catalog cat where cat.deck=item and not exists(select 1 from rusbek_marra_private.reward_legacy le where le.user_id=uid and le.old_key='match:'||cat.legacy));
  elsif k in ('card','quiz','final','spelling','sentence') then
   select * into c from rusbek_marra_private.reward_catalog where item_id=item;
   if not found or ans is null or length(ans)>4000 then rejected:=rejected+1;continue;end if;
   if k in ('card','spelling') and c.kind<>'word' or k='sentence' and c.kind<>'sentence' or k in ('quiz','final') and c.kind='sentence' or k='final' and c.item_id like 'c:%' then rejected:=rejected+1;continue;end if;
   if k='spelling' then good:=rusbek_marra_private.reward_norm(ans)=rusbek_marra_private.reward_norm(c.prompt);
   elsif k='sentence' then select exists(select 1 from jsonb_array_elements_text(c.answers) x where rusbek_marra_private.reward_sentence_norm(x)=rusbek_marra_private.reward_sentence_norm(ans)) into good;
   else select exists(select 1 from jsonb_array_elements_text(c.answers) x where rusbek_marra_private.reward_norm(x)=rusbek_marra_private.reward_norm(ans)) into good;end if;
   if k='card' and not good then rejected:=rejected+1;continue;end if;
   award:=case when k='card' then md5(rusbek_marra_private.reward_norm(c.prompt)) when c.kind='word' then md5(rusbek_marra_private.reward_norm(c.prompt)||chr(31)||rusbek_marra_private.reward_norm(c.answers->>0)) else c.item_id end;
   change:=case when not good then -1 when k='final' then 3 else 1 end;
   if change>0 and k<>'card' then
    select exists(select 1 from rusbek_marra_private.reward_legacy le where le.user_id=uid and le.old_key=any(case k when 'final' then array['quiz:'||c.legacy] when 'sentence' then array['sentence:'||c.legacy] when 'spelling' then array['spelling:'||c.legacy] else array['topicquiz:'||c.legacy,'mandatoryquiz:'||c.legacy,'practicequiz:'||c.legacy,'clozequiz:'||c.legacy,'arena:'||c.legacy] end)) into old_paid;
   end if;
  else rejected:=rejected+1;continue;end if;
  if old_paid then change:=0;end if;
  -- Record rejected repeats with delta zero as well, so replay never changes a balance.
  if change>0 and exists(select 1 from rusbek_marra_private.reward_events re where re.user_id=uid and re.kind=k and re.award_key=award and re.delta>0) then change:=0;end if;
  insert into rusbek_marra_private.reward_events(user_id,event_id,kind,award_key,delta) values(uid,rid,k,award,change) on conflict do nothing;
  if not found then duplicate:=duplicate+1;continue;end if;
  w.balance:=w.balance+change;
  if change=0 then duplicate:=duplicate+1;else processed:=processed+1;end if;
 end loop;
 update rusbek_marra_private.wallet set balance=w.balance,credited=w.credited where user_id=uid;
 return jsonb_build_object('balance',w.balance,'credited',w.credited,'reward_version',9,'ack',ack,'processed',processed,'duplicate',duplicate,'rejected',rejected);
end $$;
create function public.rusbek_reward_claim_v9(p_events jsonb)
returns jsonb language sql security invoker set search_path='' as $$select rusbek_marra_private.reward_claim(p_events)$$;
revoke all on function rusbek_marra_private.reward_norm(text),rusbek_marra_private.reward_sentence_norm(text),rusbek_marra_private.reward_claim(jsonb),public.rusbek_reward_claim_v9(jsonb) from public,anon,authenticated;
grant execute on function rusbek_marra_private.reward_claim(jsonb),public.rusbek_reward_claim_v9(jsonb) to authenticated;
notify pgrst,'reload schema';
commit;
