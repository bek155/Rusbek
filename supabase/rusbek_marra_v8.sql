-- Rusbek only. No changes to Deutschbek tables, tokens or activity.
begin;
create schema if not exists rusbek_marra_private;
revoke all on schema rusbek_marra_private from public, anon, authenticated;
grant usage on schema rusbek_marra_private to authenticated;
create table rusbek_marra_private.wallet (
 user_id uuid primary key references auth.users(id) on delete cascade,
 balance bigint not null default 0, credited bigint not null default 0,
 ice integer not null default 0 check(ice>=0), created_at timestamptz not null default clock_timestamp(),
 last_active timestamptz not null default clock_timestamp(), idle_cursor timestamptz not null default clock_timestamp(),
 usage_cursor timestamptz not null default clock_timestamp(), reset_at timestamptz,
 checked_day date not null default (now() at time zone 'Asia/Tashkent')::date-1,
 streak integer not null default 0, best integer not null default 0, seconds bigint not null default 0,
 display_name text not null default 'Rusbek o‘quvchisi'
);
create table rusbek_marra_private.device_day (
 user_id uuid not null references auth.users(id) on delete cascade,
 device uuid not null, day date not null, seconds integer not null check(seconds between 0 and 86400),
 primary key(user_id,device,day)
);
create table rusbek_marra_private.day (
 user_id uuid not null references auth.users(id) on delete cascade, day date not null,
 seconds integer not null default 0 check(seconds between 0 and 86400), frozen boolean not null default false,
 rewarded boolean not null default false, primary key(user_id,day)
);
create table rusbek_marra_private.purchase (
 user_id uuid not null references auth.users(id) on delete cascade, request_id uuid not null,
 amount integer not null check(amount in (1,3)), primary key(user_id,request_id)
);
alter table rusbek_marra_private.wallet enable row level security;
alter table rusbek_marra_private.device_day enable row level security;
alter table rusbek_marra_private.day enable row level security;
alter table rusbek_marra_private.purchase enable row level security;
revoke all on all tables in schema rusbek_marra_private from public,anon,authenticated;
create function rusbek_marra_private.hours_due(cursor_at timestamptz,stamp timestamptz)
returns bigint language sql immutable set search_path='' as $$
 select greatest(0,floor(extract(epoch from (stamp-cursor_at))/3600)::bigint)
$$;
-- A positive balance only is reset at the 72h deadline; negative balances never reset.
create function rusbek_marra_private.settle(uid uuid,stamp timestamptz)
returns void language plpgsql set search_path='' as $$
declare w rusbek_marra_private.wallet%rowtype; ih bigint; uh bigint; pi bigint; pu bigint; deadline timestamptz; b bigint;
begin
 select * into w from rusbek_marra_private.wallet where user_id=uid for update;
 if not found then return; end if;
 ih:=rusbek_marra_private.hours_due(w.idle_cursor,stamp); uh:=rusbek_marra_private.hours_due(w.usage_cursor,stamp);
 deadline:=w.last_active+interval '72 hours'; b:=w.balance;
 if stamp>=deadline and (w.reset_at is null or w.reset_at<w.last_active) then
   pi:=least(ih,rusbek_marra_private.hours_due(w.idle_cursor,deadline)); pu:=least(uh,rusbek_marra_private.hours_due(w.usage_cursor,deadline));
   b:=least(0,b-pi-pu)-(ih-pi)-(uh-pu); w.reset_at:=stamp;
 else b:=b-ih-uh; end if;
 update rusbek_marra_private.wallet set balance=b, idle_cursor=w.idle_cursor+ih*interval '1 hour',
 usage_cursor=w.usage_cursor+uh*interval '1 hour',reset_at=w.reset_at where user_id=uid;
end $$;
create function rusbek_marra_private.sync(p_device uuid,p_days jsonb,p_purchase uuid,p_amount integer)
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
 if active_now then w.last_active:=stamp; w.idle_cursor:=stamp; end if;
 for rowd in select day,seconds,frozen from rusbek_marra_private.day where user_id=uid and (seconds>=300 or frozen) order by day loop
   if previous is null or rowd.day<>previous+1 then run:=0; end if;
   if rowd.seconds>=300 then run:=run+1; end if;
   best_run:=greatest(best_run,run); previous:=rowd.day;
 end loop;
 if previous>=today-1 then curr:=run; end if;
 select coalesce(sum(seconds),0) into w.seconds from rusbek_marra_private.day where user_id=uid;
 w.streak:=curr; w.best:=greatest(w.best,best_run); w.display_name:=coalesce(in_name,w.display_name);
 update rusbek_marra_private.wallet set balance=w.balance,credited=w.credited,ice=w.ice,last_active=w.last_active,idle_cursor=w.idle_cursor,checked_day=w.checked_day,streak=w.streak,best=w.best,seconds=w.seconds,display_name=w.display_name where user_id=uid;
 select coalesce(jsonb_object_agg(day::text,jsonb_build_object('seconds',seconds,'frozen',frozen)),'{}') into days_json from rusbek_marra_private.day where user_id=uid and day>=today-62;
 return jsonb_build_object('balance',w.balance,'credited',w.credited,'ice',w.ice,'streak',w.streak,'best',w.best,'seconds',w.seconds,'days',days_json,'today',today,'server_at',stamp,'last_active',w.last_active,'idle_cursor',w.idle_cursor,'usage_cursor',w.usage_cursor,'reset_at',w.reset_at,'purchase',result);
end $$;
create function rusbek_marra_private.rank(p_sort text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); result jsonb;
begin
 if uid is null then raise insufficient_privilege; end if;
 select coalesce(jsonb_agg(jsonb_build_object('name',q.display_name,'balance',q.balance,'streak',q.streak,'seconds',q.seconds,'me',q.user_id=uid) order by q.pos),'[]') into result
 from (select *,row_number() over(order by case when p_sort='tokens' then balance when p_sort='minutes' then seconds else streak end desc, balance desc,user_id) pos from rusbek_marra_private.wallet) q
 where q.pos<=100 or q.user_id=uid;
 return result;
end $$;
-- Public API wrappers stay invoker; only the private functions hold elevated rights.
create function public.rusbek_marra_sync_v8(p_device uuid,p_days jsonb default '{}',p_purchase uuid default null,p_amount integer default null)
returns jsonb language sql security invoker set search_path='' as $$select rusbek_marra_private.sync(p_device,p_days,p_purchase,p_amount)$$;
create function public.rusbek_marra_rank_v8(p_sort text default 'streak')
returns jsonb language sql security invoker set search_path='' as $$select rusbek_marra_private.rank(p_sort)$$;
revoke all on all functions in schema rusbek_marra_private from public,anon,authenticated;
grant execute on function rusbek_marra_private.sync(uuid,jsonb,uuid,integer),rusbek_marra_private.rank(text) to authenticated;
revoke all on function public.rusbek_marra_sync_v8(uuid,jsonb,uuid,integer),public.rusbek_marra_rank_v8(text) from public,anon,authenticated;
grant execute on function public.rusbek_marra_sync_v8(uuid,jsonb,uuid,integer),public.rusbek_marra_rank_v8(text) to authenticated;
create function rusbek_marra_private.sweep() returns void language plpgsql set search_path='' as $$
declare x uuid; stamp timestamptz:=clock_timestamp();
begin
 for x in select user_id from rusbek_marra_private.wallet order by user_id loop
  perform rusbek_marra_private.settle(x,stamp);
 end loop;
end $$;
revoke all on function rusbek_marra_private.sweep() from public,anon,authenticated;
select cron.schedule('rusbek-marra-hourly-v8','7 * * * *','select rusbek_marra_private.sweep()');
notify pgrst,'reload schema';
commit;
