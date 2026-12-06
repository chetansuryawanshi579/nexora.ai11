-- NEXORA AI — Safe Idempotent Supabase Migration
-- Run this script in the Supabase SQL Editor (Dashboard -> SQL Editor -> New Query).
-- It uses IF NOT EXISTS / CREATE OR REPLACE and will NOT delete existing tables or data.

create extension if not exists pgcrypto;

-- ============================================================================
-- 1. TABLES
-- ============================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan text not null default 'trial' check (plan in ('trial', 'free', 'premium')),
  trial_started_at timestamptz not null default now(),
  trial_ends_at timestamptz not null default (now() + interval '7 days'),
  daily_limit integer not null default 30 check (daily_limit > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  request_type text not null default 'chat',
  created_at timestamptz not null default now()
);

create index if not exists idx_usage_logs_user_created
  on public.usage_logs (user_id, created_at desc);

create table if not exists public.agents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  description text not null default '',
  instructions text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_agents_user_created
  on public.agents (user_id, created_at desc);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'New Chat',
  created_at timestamptz not null default now()
);

create index if not exists idx_conversations_user_created
  on public.conversations (user_id, created_at desc);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_conversation_created
  on public.messages (conversation_id, created_at asc);

create index if not exists idx_messages_user_created
  on public.messages (user_id, created_at desc);

-- ============================================================================
-- 2. ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.usage_logs enable row level security;
alter table public.agents enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

-- profiles: users can only read/insert/update their own profile
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- subscriptions: users can ONLY view their own subscription.
-- No insert/update/delete policies for authenticated users -> prevents tampering.
drop policy if exists "subscriptions_select_own" on public.subscriptions;
create policy "subscriptions_select_own"
  on public.subscriptions for select
  to authenticated
  using (auth.uid() = user_id);

-- usage_logs: users can ONLY view their own usage history.
-- Inserts are performed exclusively by SECURITY DEFINER RPC or service_role.
drop policy if exists "usage_logs_select_own" on public.usage_logs;
create policy "usage_logs_select_own"
  on public.usage_logs for select
  to authenticated
  using (auth.uid() = user_id);

-- agents: users can manage their own agents
drop policy if exists "agents_select_own" on public.agents;
create policy "agents_select_own"
  on public.agents for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "agents_insert_own" on public.agents;
create policy "agents_insert_own"
  on public.agents for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "agents_update_own" on public.agents;
create policy "agents_update_own"
  on public.agents for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "agents_delete_own" on public.agents;
create policy "agents_delete_own"
  on public.agents for delete
  to authenticated
  using (auth.uid() = user_id);

-- conversations: users can access and manage their own conversations
drop policy if exists "conversations_select_own" on public.conversations;
create policy "conversations_select_own"
  on public.conversations for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "conversations_insert_own" on public.conversations;
create policy "conversations_insert_own"
  on public.conversations for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "conversations_update_own" on public.conversations;
create policy "conversations_update_own"
  on public.conversations for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "conversations_delete_own" on public.conversations;
create policy "conversations_delete_own"
  on public.conversations for delete
  to authenticated
  using (auth.uid() = user_id);

-- messages: users can access and manage messages in their own conversations
drop policy if exists "messages_select_own" on public.messages;
create policy "messages_select_own"
  on public.messages for select
  to authenticated
  using (
    auth.uid() = user_id
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  );

drop policy if exists "messages_insert_own" on public.messages;
create policy "messages_insert_own"
  on public.messages for insert
  to authenticated
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  );

drop policy if exists "messages_delete_own" on public.messages;
create policy "messages_delete_own"
  on public.messages for delete
  to authenticated
  using (auth.uid() = user_id);

-- ============================================================================
-- 3. AUTOMATIC SIGNUP PROVISIONING (PROFILE + 7-DAY FREE TRIAL)
-- ============================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_now timestamptz := now();
begin
  v_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
    split_part(coalesce(new.email, ''), '@', 1),
    'User'
  );

  insert into public.profiles (id, full_name, email)
  values (new.id, v_name, coalesce(new.email, ''))
  on conflict (id) do update
    set full_name = coalesce(nullif(public.profiles.full_name, ''), excluded.full_name),
        email = coalesce(nullif(public.profiles.email, ''), excluded.email);

  insert into public.subscriptions (user_id, plan, trial_started_at, trial_ends_at, daily_limit)
  values (new.id, 'trial', v_now, v_now + interval '7 days', 30)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================================
-- 4. QUOTA & ATOMIC DAILY USAGE FUNCTIONS (Asia/Kolkata TIMEZONE)
-- ============================================================================

create or replace function public.get_user_quota_status(p_user_id uuid default auth.uid())
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_caller uuid := auth.uid();
  v_target_user uuid := coalesce(p_user_id, v_caller);
  v_sub public.subscriptions%rowtype;
  v_effective_plan text;
  v_daily_limit integer;
  v_is_trial_active boolean := false;
  v_used_today integer := 0;
  v_ist_today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if v_target_user is null then
    raise exception 'Authentication required';
  end if;

  if v_caller is not null and v_caller <> v_target_user then
    raise exception 'Forbidden: cannot inspect another user quota';
  end if;

  select * into v_sub
  from public.subscriptions
  where user_id = v_target_user;

  -- Fallback if user existed before trigger was installed
  if not found then
    insert into public.subscriptions (user_id, plan, trial_started_at, trial_ends_at, daily_limit)
    values (v_target_user, 'trial', now(), now() + interval '7 days', 30)
    on conflict (user_id) do nothing;

    select * into v_sub
    from public.subscriptions
    where user_id = v_target_user;
  end if;

  if v_sub.plan = 'premium' then
    v_effective_plan := 'premium';
    v_daily_limit := greatest(v_sub.daily_limit, 1);
  elsif v_sub.plan = 'trial' and v_sub.trial_ends_at is not null and v_sub.trial_ends_at > now() then
    v_effective_plan := 'trial';
    v_daily_limit := greatest(v_sub.daily_limit, 30);
    v_is_trial_active := true;
  else
    v_effective_plan := 'free';
    v_daily_limit := 10;
  end if;

  select count(*)::integer into v_used_today
  from public.usage_logs
  where user_id = v_target_user
    and (created_at at time zone 'Asia/Kolkata')::date = v_ist_today;

  return jsonb_build_object(
    'user_id', v_target_user,
    'effective_plan', v_effective_plan,
    'stored_plan', v_sub.plan,
    'is_trial_active', v_is_trial_active,
    'trial_started_at', v_sub.trial_started_at,
    'trial_ends_at', v_sub.trial_ends_at,
    'daily_limit', v_daily_limit,
    'used_today', v_used_today,
    'remaining', greatest(v_daily_limit - v_used_today, 0),
    'timezone', 'Asia/Kolkata',
    'ist_date', v_ist_today
  );
end;
$$;

create or replace function public.consume_daily_credit(
  p_user_id uuid default auth.uid(),
  p_request_type text default 'chat'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_caller uuid := auth.uid();
  v_target_user uuid := coalesce(p_user_id, v_caller);
  v_sub public.subscriptions%rowtype;
  v_effective_plan text;
  v_daily_limit integer;
  v_is_trial_active boolean := false;
  v_used_today integer := 0;
  v_ist_today date := (now() at time zone 'Asia/Kolkata')::date;
  v_log_id uuid;
begin
  if v_target_user is null then
    raise exception 'Authentication required';
  end if;

  -- Authenticated browser/user calls can only consume their own credits.
  -- Server-side service_role calls (where auth.uid() is null) may pass p_user_id after verifying JWT.
  if v_caller is not null and v_caller <> v_target_user then
    raise exception 'Forbidden: cannot consume credits for another user';
  end if;

  -- Serialize concurrent requests for this user within this transaction
  perform pg_advisory_xact_lock(hashtext(v_target_user::text));

  select * into v_sub
  from public.subscriptions
  where user_id = v_target_user
  for update;

  if not found then
    insert into public.subscriptions (user_id, plan, trial_started_at, trial_ends_at, daily_limit)
    values (v_target_user, 'trial', now(), now() + interval '7 days', 30)
    on conflict (user_id) do nothing;

    select * into v_sub
    from public.subscriptions
    where user_id = v_target_user
    for update;
  end if;

  if v_sub.plan = 'premium' then
    v_effective_plan := 'premium';
    v_daily_limit := greatest(v_sub.daily_limit, 1);
  elsif v_sub.plan = 'trial' and v_sub.trial_ends_at is not null and v_sub.trial_ends_at > now() then
    v_effective_plan := 'trial';
    v_daily_limit := greatest(v_sub.daily_limit, 30);
    v_is_trial_active := true;
  else
    v_effective_plan := 'free';
    v_daily_limit := 10;
  end if;

  select count(*)::integer into v_used_today
  from public.usage_logs
  where user_id = v_target_user
    and (created_at at time zone 'Asia/Kolkata')::date = v_ist_today;

  if v_used_today >= v_daily_limit then
    return jsonb_build_object(
      'allowed', false,
      'reason', 'daily_limit_reached',
      'effective_plan', v_effective_plan,
      'is_trial_active', v_is_trial_active,
      'trial_ends_at', v_sub.trial_ends_at,
      'daily_limit', v_daily_limit,
      'used_today', v_used_today,
      'remaining', 0
    );
  end if;

  insert into public.usage_logs (user_id, request_type)
  values (v_target_user, coalesce(nullif(trim(p_request_type), ''), 'chat'))
  returning id into v_log_id;

  return jsonb_build_object(
    'allowed', true,
    'usage_log_id', v_log_id,
    'effective_plan', v_effective_plan,
    'is_trial_active', v_is_trial_active,
    'trial_ends_at', v_sub.trial_ends_at,
    'daily_limit', v_daily_limit,
    'used_today', v_used_today + 1,
    'remaining', greatest(v_daily_limit - (v_used_today + 1), 0)
  );
end;
$$;

revoke all on function public.get_user_quota_status(uuid) from public;
grant execute on function public.get_user_quota_status(uuid) to authenticated, service_role;

revoke all on function public.consume_daily_credit(uuid, text) from public;
grant execute on function public.consume_daily_credit(uuid, text) to authenticated, service_role;

create or replace function public.refund_daily_credit(p_usage_log_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_usage_log_id is null then
    return;
  end if;

  delete from public.usage_logs
  where id = p_usage_log_id;
end;
$$;

revoke all on function public.refund_daily_credit(uuid) from public, anon, authenticated;
grant execute on function public.refund_daily_credit(uuid) to service_role;
