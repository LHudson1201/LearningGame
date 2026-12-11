# Examples and how they were checked

These are **reference examples** for the planned grown-ups area. They are not app code, not Netlify Functions and not migrations. Keep them here until `docs/build-plan.md` says the phase is approved.

| File | What it shows | Checked how | Status (2026-12-11) |
|---|---|---|---|
| `profiles-rls.sql.md` | `profiles` table, grants, read-own policy, new-user trigger, role guard trigger, owner-only super_admin grant, denial tests | Reviewed by hand against the official pages, then **run on 2026-12-11 on a stand-in** (see "What was run" below) | **Passed on stand-in Postgres 16. Not yet run against real Supabase or a live project.** |
| `browser-auth.example.mjs` | Sign up, log in, Google, log out, forgot password, new password, calling a Function with the token | Reviewed by hand; `node --check` passed 2026-12-11 (Node v22.23.5) | **Syntax OK. Never run. Not yet run against a live project.** |
| `netlify-function-guard.example.mjs` | `requireRole` / `withRole`: verify JWT via JWKS, read role from `profiles` under RLS, 401/403, `getUser` re-check for admin actions | `node --check` passed; role logic run with stubbed `jose` and `supabase-js` (see below) | **Logic passed 7 stubbed cases. Real JWKS verification and RLS read not yet run against a live project.** |

**Why live checks are missing:** the authoring session had no shell and could not reach supabase.com. Only the stand-in checks below were done.

## What was run (2026-12-11)
**SQL, against a stand-in, not real Supabase.** PostgreSQL 16 (Debian package) in a scratch cluster, database `t`. Stand-in objects, hand-written: roles `anon`, `authenticated`, `service_role` (nologin); schema `auth` with `auth.users(id uuid pk, email text)`; `auth.uid()` reading `request.jwt.claim.sub`, falling back to `request.jwt.claims->>'sub'`; `auth.role()`. The first SQL block of `profiles-rls.sql.md` ran with no errors. Results, as `postgres` unless stated:
- Insert 2 `auth.users` rows: 2 `profiles` rows, both `role = 'user'` (PASS).
- `authenticated` as A: sees only A's row; filtering for B returns 0 rows (PASS).
- `authenticated`: `UPDATE role`, `INSERT`, `DELETE` each fail with `permission denied for table profiles` (PASS, stopped by grants).
- `anon` `SELECT`: `permission denied for table profiles` (PASS).
- Grants and policies deliberately opened for `authenticated`: role `UPDATE` fails with "role can only be changed by the project owner"; `INSERT` of `super_admin` fails with "role must start as user" (PASS, the trigger works alone).
- Owner (`postgres`) sets `super_admin`: works. Deleting an `auth.users` row cascades to `profiles`. `authenticated` cannot execute `handle_new_user()`. `authenticated` with no claims sees 0 rows.
- No bug found; the example SQL was not changed.
- **Not proven:** the real `auth.uid()` definition, real grants on Supabase's default privileges, the `supabase_auth_admin` role that inserts into `auth.users`, PostgREST role switching.

**JS.** `node --check` passed on both `.mjs` files. `netlify-function-guard.example.mjs` was copied to a scratch folder with fake `jose` and `supabase-js` modules (no network). 7 of 7 cases passed: no header 401, malformed 401, bad signature 401, `user` role on admin 403, no profile row 403, `super_admin` 200, GET 405. Expired, wrong-issuer and wrong-audience tokens were not tested because verification was stubbed.

## How to check them (next session with a shell)
1. Syntax: `node --check knowledge/supabase-auth-engineer/examples/browser-auth.example.mjs` and the same for `netlify-function-guard.example.mjs` (parses only; imports are not resolved).
2. SQL: with the Supabase CLI, `supabase start`, paste `profiles-rls.sql.md`'s first block into the local SQL editor, create two users, then run the denial tests. Without the CLI, a plain Postgres can check syntax only if you first create stub `auth` schema objects (`auth.users`, `auth.uid()`); note which you did.
3. Live project (later, Phase 2): run the denial tests in `docs/security.md` §8 against a staging project and record the date and results here.
