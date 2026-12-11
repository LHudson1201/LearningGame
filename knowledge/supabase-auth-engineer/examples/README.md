# Examples and how they were checked

These are **reference examples** for the planned grown-ups area. They are not app code, not Netlify Functions and not migrations. Keep them here until `docs/build-plan.md` says the phase is approved.

| File | What it shows | Checked how | Status (2026-12-11) |
|---|---|---|---|
| `profiles-rls.sql.md` | `profiles` table, grants, read-own policy, new-user trigger, role guard trigger, owner-only super_admin grant, denial tests | Reviewed by hand against the official RLS, user-management and column-privilege pages (see `../05-row-level-security.md`) | **Not yet run against any Postgres. Not yet run against a live project.** |
| `browser-auth.example.mjs` | Sign up, log in, Google, log out, forgot password, new password, calling a Function with the token | Reviewed by hand against the supabase-js reference notes (`../02`, `../03`, `../04`) | **Syntax not yet machine-checked. Not yet run against a live project.** |
| `netlify-function-guard.example.mjs` | `requireRole` / `withRole`: verify JWT via JWKS, read role from `profiles` under RLS, 401/403, `getUser` re-check for admin actions | Reviewed by hand against `../07-server-side-token-verification.md` | **Syntax not yet machine-checked. Not yet run against a live project.** |

**Why nothing was executed:** the session that wrote these had no shell and could not reach supabase.com. Nothing here may be described as "tested" until the steps below are done and this table is updated.

## How to check them (next session with a shell)
1. Syntax: `node --check knowledge/supabase-auth-engineer/examples/browser-auth.example.mjs` and the same for `netlify-function-guard.example.mjs` (parses only; imports are not resolved).
2. SQL: with the Supabase CLI, `supabase start`, paste `profiles-rls.sql.md`'s first block into the local SQL editor, create two users, then run the denial tests. Without the CLI, a plain Postgres can check syntax only if you first create stub `auth` schema objects (`auth.users`, `auth.uid()`); note which you did.
3. Live project (later, Phase 2): run the denial tests in `docs/security.md` §8 against a staging project and record the date and results here.
