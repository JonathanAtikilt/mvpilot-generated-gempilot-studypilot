-- Postgres/Supabase schema for studypilot
create extension if not exists pgcrypto;

create table if not exists studypilot_users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  role text not null default 'owner',
  created_at timestamptz not null default now()
);

create table if not exists studypilot_study_assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references studypilot_users(id) on delete cascade,
  title text not null,
  source_text text,
  parsed_summary text,
  metadata jsonb not null default '{}'::jsonb,
  status text not null default 'ready',
  created_at timestamptz not null default now()
);

create table if not exists studypilot_generated_items (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references studypilot_study_assets(id) on delete cascade,
  item_type text not null,
  prompt text,
  answer text,
  due_at timestamptz,
  confidence integer default 0,
  created_at timestamptz not null default now()
);

create table if not exists studypilot_activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);


create table if not exists studypilot_study_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references studypilot_users(id) on delete cascade,
  week_start date not null default current_date,
  goals text[] not null default '{}',
  schedule jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists studypilot_progress_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references studypilot_users(id) on delete cascade,
  asset_id uuid references studypilot_study_assets(id) on delete set null,
  event_type text not null,
  score integer,
  minutes integer default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists studypilot_progress_user_idx on studypilot_progress_events(user_id, created_at desc);
create index if not exists studypilot_study_assets_user_idx on studypilot_study_assets(user_id, created_at desc);
create index if not exists studypilot_generated_items_due_idx on studypilot_generated_items(due_at, confidence);