# 0003. Every Netlify Function verifies the access token and the role on every request

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `security-engineer`, `supabase-auth-engineer`, `backend-engineer`, `qa-engineer`

## Context
The admin features (Agents page, chat with agents, Approve changes) will run server-side in Netlify Functions (`docs/build-plan.md` Phase 3). There are no Functions today. The owner requires every Function to check the Supabase access token and the role on every request.

## Options considered
1. **Verify the JWT locally against the project's JWKS** (asymmetric signing keys), then read the role from `profiles` as the caller. Fast; no secret.
2. **`supabase.auth.getUser(token)`** on every request: the Auth server validates the token (catches deleted/banned users), one network call per request.
3. `supabase.auth.getClaims(token)`: JWKS verification via supabase-js, falls back to `getUser` for legacy keys.
4. Trust a role sent by the browser or found in `user_metadata`: **rejected**.

## Decision
One shared wrapper, `withRole(allowedRoles, handler)`, that every exported Function handler must use. On every request:
1. Require `Authorization: Bearer <jwt>`; else **401**.
2. Verify signature via JWKS (`<SUPABASE_URL>/auth/v1/.well-known/jwks.json`, algorithms pinned to ES256/RS256), `iss = <SUPABASE_URL>/auth/v1`, `aud = authenticated`, `exp`. Else **401**. (Option 1; option 3 is an acceptable equivalent.) Requires the project to use **asymmetric JWT signing keys**.
3. Read `role` from `public.profiles` with a Supabase client built from the **publishable key + the caller's token** (RLS returns only their row). No row → **403**.
4. Role not allowed → **403**. Admin Functions allow only `super_admin`.
5. **High-risk actions** (Approve changes, anything that writes) also call `auth.getUser(token)` (option 2) so a deleted or banned user is stopped before the token expires.
6. Never read the role from the body, query, other headers, the JWT `role` claim (that's the Postgres role) or `user_metadata`.
7. Deny by default: allowed methods only (405 otherwise); generic error bodies; `Cache-Control: no-store`; same-origin only (no `Access-Control-Allow-Origin`); never log tokens, emails or request bodies; rate-limit admin endpoints.

Reference code: `knowledge/supabase-auth-engineer/examples/netlify-function-guard.example.mjs` (**not yet run against a live project**).

## Consequences
- A test (planned, Phase 3) fails the build if any file in `netlify/functions/` exports a handler not wrapped in `withRole`, and unit tests cover 401/403 cases with forged, expired, wrong-issuer and wrong-role tokens.
- Netlify env vars needed: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (not secret). No Supabase secret key (0004).
- A logged-out token stays valid until `exp` for read-only endpoints; keep JWT expiry ≤ 1 hour (shorter is fine).
- The Approve changes and chat features will need **other** server-only secrets (for example an AI model API key, a GitHub token). Those are not Supabase keys; they live only in Netlify environment variables and need their own ADR and security review.

## Open questions
- Confirm the JWKS path on the real project (some Supabase pages show `/auth/v1/jwks`).
- If super_admin MFA is adopted, also require `aal = 'aal2'` in step 4 for admin endpoints.


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- Verify the token with JWKS first, then call `auth.getUser(token)` on every admin request (not only high-risk ones) and require `user.id === claims.sub` (security). Supersedes the 'getUser only for high-risk actions' choice.
- Pin algorithms only after checking the project's signing key type. HS256 projects have an empty JWKS. Normalize the trailing slash in `SUPABASE_URL` (Quinn).
- Never use the JWT `role` claim, which is the Postgres role. Always filter the profile read with `.eq('id', claims.sub)` (security).

## Sources
- JWTs: https://supabase.com/docs/guides/auth/jwts ; JWT signing keys: https://supabase.com/docs/guides/auth/signing-keys
- `getClaims`: https://supabase.com/docs/reference/javascript/auth-getclaims ; server-side `getSession` warning: https://supabase.com/docs/guides/auth/server-side/nextjs
- Forwarding the user's token from a function: https://supabase.com/docs/guides/functions/auth
- jose: https://github.com/panva/jose ; Netlify Functions: https://docs.netlify.com/functions/overview/
- Notes: `knowledge/supabase-auth-engineer/07-server-side-token-verification.md`
