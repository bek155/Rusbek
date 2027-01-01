begin;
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
 select count(*) into earned_count from public.rusbek_progress p cross join lateral jsonb_each(case when jsonb_typeof(p.progress->'earned')='object' then p.progress->'earned' else '{}'::jsonb end) e where p.user_id=uid and e.value='true'::jsonb;
 select left(coalesce(nullif(trim(username),''),'Rusbek o‘quvchisi'),40) into in_name from public.profiles where id=uid;
 insert into rusbek_marra_private.wallet(user_id,balance,credited,display_name) values(uid,earned_count*2,earned_count,coalesce(in_name,'Rusbek o‘quvchisi')) on conflict do nothing;
 perform rusbek_marra_private.settle(uid,stamp);
 select * into w from rusbek_marra_private.wallet where user_id=uid for update;
 -- Existing Rusbek rewards remain +2; a monotonic credited-count prevents replay.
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
 return jsonb_build_object('balance',w.balance,'credited',w.credited,'ice',w.ice,'streak',w.streak,'best',w.best,'seconds',w.seconds,'active_days',(select count(*) from rusbek_marra_private.day where user_id=uid and seconds>=300),'days',days_json,'today',today,'server_at',stamp,'last_active',w.last_active,'idle_cursor',w.idle_cursor,'usage_cursor',w.usage_cursor,'reset_at',w.reset_at,'purchase',result);
end $$;
create or replace function rusbek_marra_private.sweep() returns void language plpgsql set search_path='' as $$
declare x uuid; stamp timestamptz:=clock_timestamp(); today date:=(stamp at time zone 'Asia/Tashkent')::date; d date; w rusbek_marra_private.wallet%rowtype;
begin
 for x in select user_id from rusbek_marra_private.wallet order by user_id loop
  perform rusbek_marra_private.settle(x,stamp);
  select * into w from rusbek_marra_private.wallet where user_id=x for update;
  d:=w.checked_day+1;
  while d<today loop
   if not exists(select 1 from rusbek_marra_private.day where user_id=x and day=d and seconds>=300) and
     exists(select 1 from rusbek_marra_private.day where user_id=x and day=d-1 and (seconds>=300 or frozen)) and w.ice>0 then
      insert into rusbek_marra_private.day(user_id,day,frozen) values(x,d,true) on conflict(user_id,day) do update set frozen=true;
      w.ice:=w.ice-1;
   end if;
   d:=d+1;
  end loop;
  if not exists(select 1 from rusbek_marra_private.day where user_id=x and day>=today-1 and (seconds>=300 or frozen)) then w.streak:=0; end if;
  update rusbek_marra_private.wallet set ice=w.ice,checked_day=greatest(w.checked_day,today-1),streak=w.streak where user_id=x;
 end loop;
end $$;
notify pgrst,'reload schema';
commit;
