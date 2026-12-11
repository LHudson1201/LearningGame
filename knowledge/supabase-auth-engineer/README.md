# Knowledge folder: Supabase Auth Engineer (Quinn)

`supabase-auth-engineer` reads this folder before every answer. Put documents here that only this expert needs and that aren't already in `docs/`. Other agents (for example `backend-engineer` and `security-engineer`) may read these notes too.

## What's here (as of 2026-12-11)

| File | What it summarizes |
|---|---|
| `project-settings.md` | This project's public Supabase settings: project URL, Google redirect URI, CSP origin (no secrets) |
| `01-auth-overview-and-sessions.md` | Supabase Auth overview: access and refresh tokens, sessions, rate limits, email/SMTP |
| `02-password-auth.md` | Email and password: `signUp`, `signInWithPassword`, `signOut`, `resetPasswordForEmail`, `updateUser` |
| `03-google-sign-in.md` | Login with Google: `signInWithOAuth({ provider: 'google' })`, Google Cloud setup, redirect URLs on Netlify |
| `04-supabase-js-reference.md` | supabase-js client options (PKCE, sessions) and the methods we use |
| `05-row-level-security.md` | RLS, the profiles table pattern, column privileges, why not `user_metadata` |
| `06-api-keys.md` | Publishable vs secret keys (and the legacy anon/service_role keys) |
| `07-server-side-token-verification.md` | Verifying access tokens in Netlify Functions: JWKS, `getClaims`, `getUser` |
| `examples/` | Example SQL and JS, and exactly how (and whether) each was checked |

## How these notes were made (read this)
- **Sources:** the official Supabase docs pages named in each file. On 2026-12-11 the session that wrote them could **not fetch supabase.com directly** (the host was outside the allowed network). The notes were written from web-search summaries of those official pages, cross-checked against each other, plus the author's prior knowledge where marked **[from prior knowledge, verify]**.
- **Action:** once supabase.com is reachable, re-read each linked page, correct anything that changed, and update the "Checked" date at the top of each file.
- Anything marked **[uncertain]** must be confirmed before it is used in code.

## What belongs here
- Notes from official Supabase, supabase-js, Google sign-in and Postgres pages, with URLs and the date checked
- Example SQL and code, with how each was tested
- Decisions, corrections and preferences you want this expert to remember

## What doesn't belong here
- Research everyone needs: put it in `docs/` instead (decisions go in `docs/decisions/`)
- **Any key, password or token**, including the publishable key (it isn't secret, but it belongs in config, not notes). Never a secret key (`sb_secret_…`) or `service_role` key
- Children's or parents' personal information
- Copyrighted material you don't have the right to use

## Tips
- Use clear file names with dates, e.g. `2027-01-15-supabase-project-settings.md`.
- Delete or archive files that are no longer true, so the expert doesn't rely on them.
