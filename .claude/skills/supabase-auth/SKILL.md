---
name: supabase-auth
description: "Supabase Auth with supabase-js for grown-up accounts: email and password sign up, log in, log out and password reset, Continue with Google (signInWithOAuth), sessions, redirect URLs on Netlify, publishable vs secret keys, and verifying access tokens server-side in Netlify Functions. Use when designing, building or reviewing login, accounts or any server check of who the caller is."
user-invocable: false
---

# Supabase Auth

**Skill SK-42.** Grown-up accounts with Supabase Auth and supabase-js, and how servers verify who is calling.

**Used by:** `backend-engineer`, `supabase-auth-engineer`

**Sources in this project:** `docs/decisions/0001`–`0006`, `docs/security.md`, `docs/build-plan.md`, `docs/learning-science-and-game-design.md` §7. Notes from the official Supabase pages, with URLs and dates, are in `knowledge/supabase-auth-engineer/` (any agent may read them).

## Key knowledge
- **Who has accounts:** grown-ups only (parents, and the owner as `super_admin`). Children never get accounts or log in; their play stays on the device (`docs/decisions/0001`).
- **Keys:** the browser and the Functions use only the project URL and the **publishable key** (`sb_publishable_…`), which is designed to be public and runs as the `anon`/`authenticated` Postgres role, so RLS applies. The **secret key** (`sb_secret_…`, or legacy `service_role`) bypasses RLS and is never used in this project (`docs/decisions/0004`).
- **Browser flows (supabase-js v2):** `auth.signUp({ email, password, options: { emailRedirectTo } })`, `auth.signInWithPassword({ email, password })`, `auth.signOut()`, `auth.resetPasswordForEmail(email, { redirectTo })` then `auth.updateUser({ password })` on the reset page, `auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })`. Use `flowType: 'pkce'`.
- **Google:** Google Cloud OAuth client with the redirect URI `https://<project-ref>.supabase.co/auth/v1/callback`; your site's origins as authorized JavaScript origins; default scopes only (openid, email, profile).
- **Redirect URLs:** Site URL = production URL (no wildcards). Allow list = exact production and localhost callback paths; deploy-preview wildcards only for hosts you control, and only if previews need login.
- **Server checks:** never trust `getSession()` or anything the browser says about the user on the server. Verify the access token (JWKS at `<project-url>/auth/v1/.well-known/jwks.json` with issuer and audience checks, or `auth.getClaims()` / `auth.getUser(token)`), then read the role from `profiles` using a client that forwards the caller's token. Never read the role from `user_metadata` (users can edit it).
- **Email:** the built-in sender is rate-limited and has no SLA; production needs custom SMTP. Reset requests must not reveal whether an address has an account.

## Procedure
1. Name the actor (parent, owner, child) and the action; confirm children are not actors.
2. Pick the flow and write the exact supabase-js calls and redirect URLs.
3. For any server endpoint, write the deny cases first (no token, bad token, expired, wrong role, deleted user) and the status codes (401, 403).
4. Check the key rule: no secret key anywhere; list any other server-only secret separately and send it to `security-engineer`.
5. Check the official Supabase page for anything that may have changed; date it.
6. Send data questions to `privacy-compliance-counsel` and security questions to `security-engineer`.

## Output
The flow (steps and calls), redirect/URL settings, the server check, deny-case tests, and what still needs checking against a live project.
