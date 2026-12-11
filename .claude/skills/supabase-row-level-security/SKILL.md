---
name: supabase-row-level-security
description: "Row level security (RLS) in Supabase Postgres: the profiles table linked to auth.users, read-own-row policies, keeping the role column unchangeable by users, the new-user trigger, grants, and how to test policies. Use when designing or reviewing any Supabase table, policy, role or grant."
user-invocable: false
---

# Supabase row level security

**Skill SK-43.** Tables, grants and RLS policies in Supabase, starting with `profiles` and its `role` column.

**Used by:** `backend-engineer`, `security-engineer`, `supabase-auth-engineer`

**Sources in this project:** `docs/decisions/0002-roles-and-super-admin.md`, `docs/security.md`. Official-page notes and the example SQL are in `knowledge/supabase-auth-engineer/` (`05-row-level-security.md`, `examples/profiles-rls.sql.md`).

## Key knowledge
- Enable RLS on **every** table in an exposed schema. With RLS on and no policy, nobody using the publishable key can read or write.
- `public.profiles`: `id uuid primary key references auth.users(id) on delete cascade`, `role text not null default 'user' check (role in ('user','super_admin'))`, `created_at`. Keep it minimal; don't copy email or names from `auth.users`.
- **Read own row only:** `for select to authenticated using ((select auth.uid()) = id)`. Wrapping `auth.uid()` in `select` lets Postgres evaluate it once per statement.
- **Role can never be changed by users:** no insert, update or delete policy; revoke all table privileges from `anon` and `authenticated`, then grant only `select` to `authenticated`; add a trigger that rejects role changes coming from API roles. Column-level revokes alone don't work while a table-level grant exists.
- **New users:** an `after insert on auth.users` trigger calls a `security definer` function with `set search_path = ''` that inserts `(id)` only, so the role always starts as `user`. Never copy a role from `raw_user_meta_data`.
- **super_admin** is granted only by the owner in the SQL editor or Table editor, never by app code.
- RLS is for security, not filtering; still add explicit filters in queries and index columns used in policies.

## Procedure
1. List each table's actors and allowed actions (select/insert/update/delete).
2. Write grants first (least privilege), then one policy per action per role, scoped `to authenticated` (or `anon` only when truly public).
3. Write the denial tests: other user's row, role change, insert with a role, anon access.
4. Run the SQL on a local Supabase (`supabase start`) or Postgres before calling it tested; otherwise label it "not yet run against a live project".
5. Get `security-engineer` review; get `privacy-compliance-counsel` review if the table holds personal data.

## Output
SQL (table, grants, policies, triggers), a policy table (actor × action → allowed?), and the denial tests with how they were run.
