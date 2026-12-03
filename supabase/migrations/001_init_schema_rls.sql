-- Legit Free-Tier MVP v1.1.0 Schema & Row Level Security (AD-4, AD-5, AD-6, AD-8)
-- Run in Supabase SQL Editor (ap-southeast-1 Singapore).
-- Reminder: Disable "Confirm email" in Supabase Auth > Providers > Email for v1.1 (AD-5).

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null unique,
  university text not null default '',
  semester text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_results (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  raw_answers char(45) not null check (raw_answers ~ '^[ABCD]{45}$'),
  scoring_version text not null default 'v1.1-journal',
  primary_tree_id text not null,
  parent_cluster_id text not null check (
    parent_cluster_id in ('advokat', 'corporate', 'notaris', 'jaksa_hakim', 'akademisi')
  ),
  dimension_scores jsonb not null,
  ranking jsonb not null,
  completed_at timestamptz not null default now()
);

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title_id text not null,
  title_en text not null,
  summary_id text not null,
  summary_en text not null,
  organizer text not null,
  category text not null check (category in ('competition', 'certification', 'event')),
  parent_clusters text[] not null check (cardinality(parent_clusters) >= 1),
  deadline date not null,
  source_type text not null default 'instagram' check (source_type in ('instagram', 'website')),
  source_handle text not null default '',
  registration_url text not null check (registration_url ~ '^https?://'),
  is_archived boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Prevent client-side escalation of profiles.role (promote admins only via SQL Editor / service_role)
create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
security definer
as $$
begin
  if auth.role() = 'authenticated' then
    if tg_op = 'INSERT' and new.role <> 'student' then
      raise exception 'Client inserts must use role student';
    end if;
    if tg_op = 'UPDATE' and new.role <> old.role then
      raise exception 'Role changes are restricted to database administrators';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_profiles_role_lock on public.profiles;
create trigger trg_profiles_role_lock
before insert or update on public.profiles
for each row execute function public.prevent_role_escalation();

-- Helper function for RLS admin check
create or replace function public.is_legit_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.quiz_results enable row level security;
alter table public.opportunities enable row level security;

-- Profiles policies
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_legit_admin());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'student');

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Quiz Results policies (1 latest row per student, overwrite on retake)
drop policy if exists "quiz_results_select_own_or_admin" on public.quiz_results;
create policy "quiz_results_select_own_or_admin"
  on public.quiz_results for select
  using (auth.uid() = user_id or public.is_legit_admin());

drop policy if exists "quiz_results_insert_own" on public.quiz_results;
create policy "quiz_results_insert_own"
  on public.quiz_results for insert
  with check (auth.uid() = user_id);

drop policy if exists "quiz_results_update_own" on public.quiz_results;
create policy "quiz_results_update_own"
  on public.quiz_results for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Opportunities policies (public read active; admin full write)
drop policy if exists "opportunities_select_public_or_admin" on public.opportunities;
create policy "opportunities_select_public_or_admin"
  on public.opportunities for select
  using (is_archived = false or public.is_legit_admin());

drop policy if exists "opportunities_admin_insert" on public.opportunities;
create policy "opportunities_admin_insert"
  on public.opportunities for insert
  with check (public.is_legit_admin());

drop policy if exists "opportunities_admin_update" on public.opportunities;
create policy "opportunities_admin_update"
  on public.opportunities for update
  using (public.is_legit_admin())
  with check (public.is_legit_admin());

drop policy if exists "opportunities_admin_delete" on public.opportunities;
create policy "opportunities_admin_delete"
  on public.opportunities for delete
  using (public.is_legit_admin());
