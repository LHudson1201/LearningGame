# Review and tests: ADRs 0002–0004 and examples — supabase-auth-engineer (Quinn), 2026-12-11

## What was run (against a stand-in, not real Supabase)
- **Setup.** PostgreSQL 16 scratch cluster, with stand-ins for Supabase's `anon`, `authenticated` and `service_role` roles, the `auth.users` table, `auth.uid()` and `auth.role()`. The example SQL from `knowledge/supabase-auth-engineer/examples/profiles-rls.sql.md` ran with no errors.
- **SQL results (all as expected):**
  - New users get a `profiles` row with role `user`.
  - A signed-in user sees only their own row.
  - Updating `role`, inserting and deleting all fail with "permission denied".
  - `anon` cannot read the table.
  - With grants and policies deliberately opened, the trigger alone still blocks a role change and an insert as `super_admin`.
  - The owner (`postgres`) can set `super_admin`.
  - Deleting an `auth.users` row cascades to the user's profile.
  - API roles cannot execute `handle_new_user()`.
- **JS.** `node --check` passes on both `.mjs` examples. The Netlify Function guard was also run with stubbed `jose` and `supabase-js` and no network. All 7 cases passed: no header, malformed token and bad signature return 401; role `user` on an admin route and a missing profile row return 403; `super_admin` returns 200; GET returns 405. Expired-token, wrong-issuer and wrong-audience checks were not tested.
- **Still unverified (supabase.com is blocked here):** the real `auth.uid()` definition, default grants on new tables, the JWKS path, and key retirement dates.

## ADR corrections
- **0002:**
  - Status wording: "passed on stand-in Postgres 16; not yet run on real Supabase".
  - The guard trigger checks `current_user`, so any future `security definer` function that writes `profiles` would bypass it. Such a function must never be exposed to the API roles.
  - `app_metadata` can also be set by the owner with SQL.
- **0003:**
  - Pinning ES256 and RS256 would reject every token if the project uses Ed25519 or HS256 keys. Check which signing key the project uses.
  - On an HS256 project the JWKS is empty, so every request would get a 401.
  - Normalize a trailing slash in `SUPABASE_URL`, or the issuer check fails.
- **0004:**
  - Projects probably already have a legacy `service_role` key and may have a default secret key. The rule is "never copy or use it". The owner should consider rotating or disabling it.
  - The publishable key is not a JWT. It maps to `anon`, and a user token in the `Authorization` header makes the role `authenticated`.
