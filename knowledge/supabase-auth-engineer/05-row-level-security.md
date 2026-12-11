# Row level security and the profiles table

**Checked:** 2026-12-11, via web-search summaries of the official pages (direct fetch of supabase.com was blocked). Re-verify.

**Sources**
- Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- RLS performance: https://supabase.com/docs/guides/database/postgres/row-level-security-performance
- User management (profiles + trigger): https://supabase.com/docs/guides/auth/managing-user-data
- Column level security: https://supabase.com/docs/guides/database/postgres/column-level-security
- Trigger troubleshooting: https://supabase.com/docs/guides/troubleshooting/dashboard-errors-when-managing-users-N1ls4A
- PostgreSQL row security: https://www.postgresql.org/docs/current/ddl-rowsecurity.html

## Facts
- RLS must be enabled on every table in an exposed schema (`public`). Enabled with no policies = no access for `anon`/`authenticated`.
- Policies should name the role (`to authenticated`) and wrap auth functions: `using ((select auth.uid()) = id)`. The `select` wrapper lets Postgres cache the value per statement; it only works when the value doesn't depend on the row.
- Index columns used in policies (`id` is the primary key, so already indexed).
- RLS is for security, not filtering; still filter explicitly in queries.
- **Profiles pattern (official):** `public.profiles.id` references `auth.users(id) on delete cascade`; a trigger function declared `security definer` with `set search_path = ''` inserts the profile row `after insert on auth.users`. A failing trigger blocks sign-ups, so test it.
- **Column privileges:** you can `revoke update (col)` from `authenticated`, but a table-level grant still applies, so you must revoke the table-level privilege first. Supabase recommends RLS plus a separate roles setup for most cases rather than column privileges.
- **Don't authorize with `user_metadata`.** **[from prior knowledge, verify]** `raw_user_meta_data` (`user_metadata`) can be changed by the signed-in user through `updateUser({ data })`; `app_metadata` can't. We don't use either for roles: the role lives in `profiles.role`.
- **Supabase default grants [uncertain]:** historically, new tables in `public` were granted to `anon` and `authenticated` by default. That is why our SQL revokes everything and grants only `select`. Check whether newer projects changed this default; the explicit revoke is safe either way.

## Our design (`docs/decisions/0002`)
| Actor | select own | select others | insert | update role | update anything | delete |
|---|---|---|---|---|---|---|
| anon | no | no | no | no | no | no |
| authenticated (`user` or `super_admin`) | **yes** | no | no | **no** | no | no |
| new-user trigger (security definer) | — | — | inserts `(id)` only; role defaults to `user` | — | — | — |
| owner in SQL editor / dashboard | yes | yes | yes | **yes (only way to grant super_admin)** | yes | yes |

Defense in depth for the role: (1) no update policy, (2) no update grant, (3) a trigger that raises if the role changes under an API role. See `examples/profiles-rls.sql.md`.
