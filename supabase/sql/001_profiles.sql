-- 001_profiles.sql: grown-up profiles with a role, row level security and a role guard.
-- ADR 0002. Safe to re-run. Run by the project owner in the Supabase dashboard: SQL Editor, paste, Run.
-- It is not run by the app or by Netlify. The app never uses a secret or service_role key.
--
-- Tested on a stand-in PostgreSQL 16 on 2026-12-11. Before calling it accepted, run the denial
-- tests in knowledge/supabase-auth-engineer/examples/profiles-rls.sql.md on a local Supabase
-- (`supabase start`) or a staging project, and record the results (docs/security.md section 8).
--
-- To make yourself super_admin afterwards, run by hand (never in app code):
--   update public.profiles set role = 'super_admin' where id = '<your auth user uuid>';

begin;

-- 1. Table: one row per grown-up account. Minimal on purpose: no email, no name.
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  role       text not null default 'user' check (role in ('user', 'super_admin')),
  created_at timestamptz not null default now()
);

-- 2. Row level security on, then least-privilege grants.
alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

-- 3. The only policy: a signed-in user can read their own row.
drop policy if exists "profiles: read own row" on public.profiles;
create policy "profiles: read own row"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);
-- No insert, update or delete policies: users can never create, change or remove profiles.

-- 4. Create the profile when an auth user is created. Inserts the id only,
--    so the role always starts as 'user'. Never copies anything from raw_user_meta_data.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5. Defense in depth: reject role changes (or a non-default role on insert)
--    made through the Data API roles, even if a future policy or grant opens the table.
--    The owner working in the SQL editor runs as postgres, so this does not block them.
create or replace function public.prevent_role_change_via_api()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('anon', 'authenticated', 'service_role') then
    if tg_op = 'INSERT' and new.role <> 'user' then
      raise exception 'role must start as user';
    elsif tg_op = 'UPDATE' and new.role is distinct from old.role then
      raise exception 'role can only be changed by the project owner';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_role_guard on public.profiles;
create trigger profiles_role_guard
  before insert or update on public.profiles
  for each row execute function public.prevent_role_change_via_api();

-- 6. Backfill: accounts created before this script get a profile (role 'user').
insert into public.profiles (id) select id from auth.users on conflict (id) do nothing;

commit;
