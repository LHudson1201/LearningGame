# Example SQL: profiles table, RLS, role protection

**Status: reference example, NOT a migration. Not yet run against a live project or real Supabase.** On 2026-12-11 the first block and the denial tests passed on a stand-in PostgreSQL 16 (hand-made `auth` schema); see `README.md` in this folder for exactly what was run.

Sources: see `../05-row-level-security.md`.

```sql
-- 1. Table: one row per grown-up account. Minimal on purpose: no email, no name.
create table public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  role       text not null default 'user' check (role in ('user', 'super_admin')),
  created_at timestamptz not null default now()
);

-- 2. Row level security on, then least-privilege grants.
alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

-- 3. The only policy: a signed-in user can read their own row.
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

create trigger profiles_role_guard
  before insert or update on public.profiles
  for each row execute function public.prevent_role_change_via_api();
```

## Owner-only: grant super_admin (run by hand in the Supabase SQL editor)
```sql
-- Replace the uuid with the owner's auth user id (Authentication → Users). Never put this in app code.
update public.profiles set role = 'super_admin' where id = '00000000-0000-0000-0000-000000000000';
```

## Denial tests to run on a local Supabase (`supabase start`) before calling this tested
```sql
-- Simulate a signed-in user A inside a transaction.
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"<user-A-uuid>","role":"authenticated"}';

select * from public.profiles;                                  -- expect exactly 1 row (A)
select * from public.profiles where id = '<user-B-uuid>';       -- expect 0 rows
update public.profiles set role = 'super_admin' where id = '<user-A-uuid>';  -- expect permission denied
insert into public.profiles (id, role) values ('<user-A-uuid>', 'super_admin'); -- expect permission denied
delete from public.profiles where id = '<user-A-uuid>';         -- expect permission denied
rollback;

begin;
set local role anon;
select * from public.profiles;                                  -- expect permission denied or 0 rows
rollback;
```

**[uncertain, still unverified on real Supabase]** whether `request.jwt.claims` is the exact setting `auth.uid()` reads in the current Supabase version (older versions used `request.jwt.claim.sub`). Check `auth.uid()`'s definition in the local database first.
