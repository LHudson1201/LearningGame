# API keys: publishable vs secret

**Checked:** 2026-12-11, via web-search summaries of the official pages (direct fetch of supabase.com was blocked). Re-verify.

**Sources**
- Understanding API keys: https://supabase.com/docs/guides/api/api-keys
- Migrating to publishable and secret keys: https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys
- Changelog, upcoming changes to API keys: https://supabase.com/changelog/29260-upcoming-changes-to-supabase-api-keys
- Discussion on legacy key deprecation: https://github.com/orgs/supabase/discussions/40300

## Facts
| Key | Prefix | Safe in browser/repo? | Postgres role | RLS |
|---|---|---|---|---|
| **Publishable** | `sb_publishable_…` | Yes; designed to be public (web and mobile apps) | `anon` when no user is signed in; `authenticated` with a user's JWT | **Applies** |
| **Secret** | `sb_secret_…` | **No**; backend only | `service_role` | **Bypassed** |
| Legacy `anon` (JWT) | `eyJ…` | Yes | `anon` | Applies |
| Legacy `service_role` (JWT) | `eyJ…` | **No** | `service_role` | Bypassed |

- New secret keys are reported to be rejected (401) when sent from a browser. **[secondary source; verify]**
- Secret keys can be rotated: create a new one, switch, delete the old one.
- Legacy anon/service_role keys are being retired; sources disagree on the date (end of 2026 vs early 2027). **We use only the new publishable key**, so this doesn't affect us.

## Our rule (`docs/decisions/0004`)
- Browser and Netlify Functions use **only** `SUPABASE_URL` + `SUPABASE_PUBLISHABLE_KEY`.
- **No Supabase secret key or service_role key exists in the repo, the browser, Netlify env vars or any knowledge folder.**
- Functions act **as the caller** by forwarding the user's access token; RLS decides what they can read.

## What we give up without a secret key
| Need | Without secret key | Plan |
|---|---|---|
| Read the caller's role | Works: RLS lets a user read their own row | Done this way |
| List all users / change roles from the app | Not possible (good: owner uses the dashboard) | Intentional |
| Delete a user's auth account from the app | Not possible with Admin API | A `security definer` SQL function `delete_my_account()` callable only for `auth.uid()` **[uncertain: confirm Supabase allows deleting from `auth.users` this way]**, or the owner deletes in the dashboard within the retention policy's deadline |
| Server-to-server jobs (cron cleanup) | Not possible via API | Use `pg_cron` inside the database or manual owner runs |
