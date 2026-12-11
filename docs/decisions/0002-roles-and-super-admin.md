# 0002. Roles: `profiles.role` with `user` (default) and `super_admin`; users can never change their role

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `security-engineer`, `supabase-auth-engineer`, `backend-engineer`

## Context
Only the owner may open the **Agents page**, **chat with agents** or **Approve changes** (planned admin features; none exist in the app yet, see `docs/build-plan.md` Phase 3). Everyone else is a parent. The role must be impossible for a user to change, and readable by our Netlify Functions without a secret key (0004).

## Options considered
1. **`public.profiles` table with a `role` column, protected by RLS** (chosen).
2. Role in `user_metadata`: rejected, because users can edit their own `user_metadata`.
3. Role in `app_metadata` / a custom access-token hook: tamper-proof, but setting it needs the Admin API (secret key) or a hook; adds a claim that's stale until token refresh. Possible later.
4. Column-level privileges only: Supabase notes they don't work while a table-level grant exists and recommends RLS instead.

## Decision
- Table `public.profiles (id uuid pk → auth.users(id) on delete cascade, role text not null default 'user' check (role in ('user','super_admin')), created_at timestamptz)`.
- **RLS enabled.** Grants: revoke all from `anon` and `authenticated`; grant `select` to `authenticated`.
- **One policy:** `for select to authenticated using ((select auth.uid()) = id)`. People read only their own row.
- **No insert, update or delete policies.** A `security definer` trigger on `auth.users` inserts `(id)` only, so every new account starts as `user`; nothing is copied from sign-up metadata.
- **Role guard trigger** rejects any role change (or non-`user` insert) made under the API roles `anon`, `authenticated`, `service_role`. Three layers: no policy, no grant, trigger.
- **`super_admin` is granted only by the owner**, by hand in the Supabase SQL editor or Table editor. No app code, Function or API can grant it. Keep the number of super_admins to the owner (and at most one named backup).
- The owner's super_admin account should use a strong unique password or Google with 2-step verification; consider Supabase MFA for it (open question).

Example SQL and denial tests: `knowledge/supabase-auth-engineer/examples/profiles-rls.sql.md` (**not yet run against a live project**).

## Consequences
- The browser can read the user's own role (to show or hide admin links), but **hiding a link is not security**; every admin action is checked on the server (0003).
- Adding fields parents may edit later (for example a display name) needs a **separate** update policy and must keep the role guard trigger.
- Role changes take effect on the next request, because Functions read the role from the table each time.

## Open questions
- Require MFA (TOTP) for `super_admin`? Recommended; needs a check of `aal` in 0003.
- Is a second super_admin (backup) wanted?
- Confirm against the current Supabase docs whether new tables still get default grants to `anon`/`authenticated` (our explicit revoke is safe either way).


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- MFA (`aal2`) is mandatory for super_admin and enforced in `withRole` (security).
- SQL status: passed on stand-in Postgres 16, not yet run on real Supabase. Before acceptance, run the denial tests (including a temporary-UPDATE-grant test of the trigger, and a test that a failing `handle_new_user` doesn't block sign-ups) on `supabase start` (security, Quinn).
- Any future `security definer` function that writes `profiles` bypasses the trigger and must never be exposed to API roles (Quinn).

## Sources
- Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- RLS performance: https://supabase.com/docs/guides/database/postgres/row-level-security-performance
- User management (profiles + trigger): https://supabase.com/docs/guides/auth/managing-user-data
- Column level security: https://supabase.com/docs/guides/database/postgres/column-level-security
- Notes: `knowledge/supabase-auth-engineer/05-row-level-security.md`
