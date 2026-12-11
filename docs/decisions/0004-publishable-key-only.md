# 0004. Use only the project URL and the publishable key; never the secret key

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `security-engineer`, `supabase-auth-engineer`, `devops-engineer`

## Context
Supabase has a **publishable key** (`sb_publishable_…`, safe to expose, runs as `anon`/`authenticated` so RLS applies) and a **secret key** (`sb_secret_…`, backend only, runs as `service_role` and **bypasses RLS**). Legacy `anon`/`service_role` JWT keys are being retired. The owner requires: use only the project URL and the publishable key, never the secret key.

## Decision
- The browser (grown-ups and admin areas) and the Netlify Functions use **only** `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`.
- **No Supabase secret key or `service_role` key** in the repo, the browser bundle, Netlify environment variables, CI, knowledge folders or chat with agents. Don't create one for this project unless a new ADR accepts it.
- Functions **act as the caller** (publishable key + the caller's access token), so RLS governs every query (0003).
- The publishable key may be committed in a small config file for the grown-ups area (it's public by design) or injected at deploy; either way it's not treated as a secret, but it's also not pasted into notes or knowledge folders.
- A planned test fails the build if `sb_secret_` or `service_role` appears anywhere in the repo (except this ADR, the security doc and the agent's notes, which mention them as words).

## Trade-offs (what we give up)
| Capability | Status without the secret key | Plan |
|---|---|---|
| Read caller's role | Works through RLS | — |
| Grant/revoke `super_admin` from the app | Not possible | Intentional: owner uses the SQL editor |
| List users or manage accounts in the admin UI | Not possible | Owner uses the Supabase dashboard |
| Delete a parent's auth account on request | No Admin API | Option A: a `security definer` SQL function that deletes only `auth.uid()`'s own user **[confirm this is supported]**; Option B: owner deletes in the dashboard within the retention policy's deadline |
| Scheduled clean-up (inactive accounts) | No API-level job | `pg_cron` inside the database, or a manual monthly owner task |

## Consequences
- Lower blast radius: a leaked Function or browser bundle can never bypass RLS.
- RLS must be correct on every table, because it is the only control. Every new table needs RLS and denial tests (`docs/security.md` §8).
- If a future feature truly needs the secret key, that's a new ADR: the key lives **only** in Netlify environment variables (scoped to Functions, never `PUBLIC_`/build-exposed), used by one audited Function, rotated on any suspicion of leak. **The owner decides.**


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- Account deletion at launch: the owner deletes accounts by hand (Option B). A self-delete function only later, limited to the caller's own uid and requiring a fresh sign-in (security).
- Restate the rule as "never copy or use" the legacy `service_role` and default secret keys, which probably already exist. The owner considers rotating or disabling them (Quinn).
- The 'no service_role' grep test must exempt the SQL guard text (security).

## Sources
- API keys: https://supabase.com/docs/guides/api/api-keys
- Migrating to new keys: https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys
- Notes: `knowledge/supabase-auth-engineer/06-api-keys.md`
