-- Shared Supabase Auth identity, isolated Rusbek learning data.
create table public.rusbek_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 progress jsonb not null default '{}'::jsonb check (jsonb_typeof(progress)='object' and octet_length(progress::text)<=262144),
 updated_at timestamptz not null default now()
);
alter table public.rusbek_progress enable row level security;
revoke all on public.rusbek_progress from public, anon, authenticated;
grant select, insert, update on public.rusbek_progress to authenticated;
create policy rusbek_own_read on public.rusbek_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy rusbek_own_insert on public.rusbek_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy rusbek_own_update on public.rusbek_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- Atomic, per-field merge avoids overwriting unrelated progress on a second device.
create function public.rusbek_sync_v2(p_patch jsonb default '{}'::jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
 uid uuid := auth.uid();
 current_state jsonb;
 field text;
 item record;
 patch jsonb;
begin
 if uid is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if p_patch is null or jsonb_typeof(p_patch)<>'object' or octet_length(p_patch::text)>262144 then raise exception 'Invalid progress patch'; end if;
 insert into public.rusbek_progress(user_id) values(uid) on conflict(user_id) do nothing;
 select progress into current_state from public.rusbek_progress where user_id=uid for update;
 foreach field in array array['earned','known','mistakes','completed','writing'] loop
   patch := p_patch->field;
   if jsonb_typeof(patch)='object' then
     if jsonb_typeof(current_state->field) is distinct from 'object' then current_state:=jsonb_set(current_state,array[field],'{}'::jsonb,true); end if;
     for item in select key,value from jsonb_each(patch) loop
       if length(item.key)>180 then continue; end if;
       if field='earned' then
         if item.value='true'::jsonb then current_state:=jsonb_set(current_state,array[field,item.key],item.value,true); end if;
       elsif field in ('known','mistakes') then
         if jsonb_typeof(item.value)='boolean' then current_state:=jsonb_set(current_state,array[field,item.key],item.value,true); end if;
       elsif field='completed' then
         if jsonb_typeof(item.value)='number' then
           if (item.value::text)::numeric between 0 and 100 then
             current_state:=jsonb_set(current_state,array[field,item.key],to_jsonb(greatest(coalesce((current_state->field->>item.key)::numeric,0),(item.value::text)::numeric)),true);
           end if;
         end if;
       elsif field='writing' and jsonb_typeof(item.value)='string' and length(item.value::text)<=10000 then
         current_state:=jsonb_set(current_state,array[field,item.key],item.value,true);
       end if;
     end loop;
   end if;
 end loop;
 if jsonb_typeof(p_patch->'name')='string' and length(p_patch->>'name')<=40 then current_state:=jsonb_set(current_state,'{name}',p_patch->'name',true); end if;
 if p_patch<>'{}'::jsonb then
   update public.rusbek_progress set progress=current_state,updated_at=now() where user_id=uid;
 end if;
 return current_state;
end
$$;
revoke all on function public.rusbek_sync_v2(jsonb) from public, anon;
grant execute on function public.rusbek_sync_v2(jsonb) to authenticated;
