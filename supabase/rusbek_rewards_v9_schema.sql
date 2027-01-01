begin;
create table rusbek_marra_private.reward_catalog(
 item_id text primary key, kind text not null check(kind in ('word','grammar','sentence')),
 prompt text not null, answers jsonb not null check(jsonb_typeof(answers)='array' and jsonb_array_length(answers)>0),
 deck text, legacy text not null
);
create index rusbek_reward_deck_v9 on rusbek_marra_private.reward_catalog(deck);
create table rusbek_marra_private.reward_events(
 user_id uuid not null references auth.users(id) on delete cascade,event_id uuid not null,
 kind text not null check(kind in ('card','quiz','final','spelling','sentence','match')),
 award_key text not null, delta integer not null,created_at timestamptz not null default clock_timestamp(),
 primary key(user_id,event_id)
);
create unique index rusbek_reward_once_v9 on rusbek_marra_private.reward_events(user_id,kind,award_key) where delta>0;
create table rusbek_marra_private.reward_legacy(
 user_id uuid not null references auth.users(id) on delete cascade,old_key text not null,
 primary key(user_id,old_key)
);
alter table rusbek_marra_private.reward_catalog enable row level security;
alter table rusbek_marra_private.reward_events enable row level security;
alter table rusbek_marra_private.reward_legacy enable row level security;
create policy deny_direct on rusbek_marra_private.reward_catalog for all to anon,authenticated using(false) with check(false);
create policy deny_direct on rusbek_marra_private.reward_events for all to anon,authenticated using(false) with check(false);
create policy deny_direct on rusbek_marra_private.reward_legacy for all to anon,authenticated using(false) with check(false);
revoke all on rusbek_marra_private.reward_catalog,rusbek_marra_private.reward_events,rusbek_marra_private.reward_legacy from public,anon,authenticated;
alter table rusbek_marra_private.wallet add column reward_epoch timestamptz;
commit;
