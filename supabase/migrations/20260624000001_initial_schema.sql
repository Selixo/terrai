-- =============================================================
-- Terrai — Initial Schema
-- =============================================================

-- ─────────────────────────────────────────────────────────────
-- ENUMS
-- ─────────────────────────────────────────────────────────────

create type user_plan as enum ('free', 'private', 'agent');

create type report_status as enum ('pending', 'generating', 'done', 'failed');

create type section_status as enum ('green', 'yellow', 'red');

create type payment_type as enum ('single', 'refresh', 'sub_private', 'sub_agent');

create type payment_status as enum ('pending', 'paid', 'failed', 'refunded');

create type payment_provider as enum ('stripe', 'p24');

create type subscription_status as enum ('active', 'cancelled', 'past_due');

create type subscription_plan as enum ('private', 'agent');

-- ─────────────────────────────────────────────────────────────
-- PROFILES
-- Extends Supabase Auth users (auth.users)
-- ─────────────────────────────────────────────────────────────

create table profiles (
  id                  uuid primary key references auth.users (id) on delete cascade,
  email               text not null,
  plan                user_plan not null default 'free',
  reports_used_today  smallint not null default 0 check (reports_used_today >= 0),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- Auto-create profile on user signup
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ─────────────────────────────────────────────────────────────
-- SUBSCRIPTIONS
-- ─────────────────────────────────────────────────────────────

create table subscriptions (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid not null references profiles (id) on delete cascade,
  plan                subscription_plan not null,
  status              subscription_status not null default 'active',
  provider_sub_id     text not null,                    -- Stripe subscription ID
  current_period_end  timestamptz not null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),

  constraint subscriptions_provider_sub_id_unique unique (provider_sub_id)
);

create index idx_subscriptions_user_id on subscriptions (user_id);
create index idx_subscriptions_status on subscriptions (status);

-- ─────────────────────────────────────────────────────────────
-- REPORTS
-- ─────────────────────────────────────────────────────────────

create table reports (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid not null references profiles (id) on delete cascade,
  parcel_id           text not null,                    
  parcel_address      text not null,                    
  status              report_status not null default 'pending',
  schema_version      smallint not null default 1 check (schema_version >= 1),
  pdf_url             text,                             
  score               jsonb,                            
  sections            jsonb,                           
  error_message       text,                            
  expires_refresh_at  timestamptz not null default (now() + interval '6 months'),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),

  constraint reports_pdf_url_when_done check (
    status != 'done' or pdf_url is not null
  )
);

create index idx_reports_user_id on reports (user_id);
create index idx_reports_parcel_id on reports (parcel_id);
create index idx_reports_status on reports (status);
create index idx_reports_expires_refresh_at on reports (expires_refresh_at);

-- ─────────────────────────────────────────────────────────────
-- PAYMENTS
-- ─────────────────────────────────────────────────────────────

create table payments (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references profiles (id) on delete cascade,
  report_id     uuid references reports (id) on delete set null, 
  type          payment_type not null,
  amount        integer not null check (amount > 0),              
  currency      char(3) not null default 'PLN',
  provider      payment_provider not null,
  provider_id   text not null,                                    
  status        payment_status not null default 'pending',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),

  constraint payments_provider_id_unique unique (provider_id)
);

create index idx_payments_user_id on payments (user_id);
create index idx_payments_report_id on payments (report_id);
create index idx_payments_status on payments (status);

-- ─────────────────────────────────────────────────────────────
-- PARCEL CACHE
-- Shared across users — raw API responses per parcel
-- ─────────────────────────────────────────────────────────────

create table parcel_cache (
  parcel_id   text primary key,
  raw_data    jsonb not null,
  fetched_at  timestamptz not null default now(),
  expires_at  timestamptz not null default (now() + interval '7 days')
);

create index idx_parcel_cache_expires_at on parcel_cache (expires_at);

-- ─────────────────────────────────────────────────────────────
-- UPDATED_AT TRIGGER (shared function)
-- ─────────────────────────────────────────────────────────────

create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_profiles_updated_at
  before update on profiles
  for each row execute procedure set_updated_at();

create trigger set_subscriptions_updated_at
  before update on subscriptions
  for each row execute procedure set_updated_at();

create trigger set_reports_updated_at
  before update on reports
  for each row execute procedure set_updated_at();

create trigger set_payments_updated_at
  before update on payments
  for each row execute procedure set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- Convention: policy name = <table>_<role>_<action>
-- ─────────────────────────────────────────────────────────────

alter table profiles enable row level security;
alter table subscriptions enable row level security;
alter table reports enable row level security;
alter table payments enable row level security;
alter table parcel_cache enable row level security;

-- profiles
create policy profiles_user_select
  on profiles for select
  using (auth.uid() = id);

create policy profiles_user_update
  on profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- subscriptions
create policy subscriptions_user_select
  on subscriptions for select
  using (auth.uid() = user_id);

-- reports
create policy reports_user_select
  on reports for select
  using (auth.uid() = user_id);

create policy reports_user_insert
  on reports for insert
  with check (auth.uid() = user_id);

-- payments
create policy payments_user_select
  on payments for select
  using (auth.uid() = user_id);

create policy parcel_cache_authenticated_select
  on parcel_cache for select
  to authenticated
  using (true);