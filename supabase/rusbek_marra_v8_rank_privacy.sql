begin;
create policy rusbek_marra_no_direct_access on rusbek_marra_private.wallet for all to anon,authenticated using (false) with check (false);
create policy rusbek_marra_no_direct_access on rusbek_marra_private.device_day for all to anon,authenticated using (false) with check (false);
create policy rusbek_marra_no_direct_access on rusbek_marra_private.day for all to anon,authenticated using (false) with check (false);
create policy rusbek_marra_no_direct_access on rusbek_marra_private.purchase for all to anon,authenticated using (false) with check (false);
create or replace function rusbek_marra_private.rank(p_sort text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); result jsonb;
begin
 if uid is null then raise insufficient_privilege; end if;
 select coalesce(jsonb_agg(jsonb_build_object('pos',q.pos,'name',q.display_name,'balance',q.balance,'streak',q.streak,'seconds',q.seconds,'me',q.user_id=uid) order by q.pos),'[]') into result
 from (select *,row_number() over(order by case when p_sort='tokens' then balance when p_sort='minutes' then seconds else streak end desc, balance desc,user_id) pos from rusbek_marra_private.wallet) q
 where q.pos<=100 or q.user_id=uid;
 return result;
end $$;
notify pgrst,'reload schema';
commit;
