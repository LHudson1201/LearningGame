# Verifying the access token and role in Netlify Functions

**Checked:** 2026-12-11, via web-search summaries of the official pages (direct fetch of supabase.com was blocked). Re-verify.

**Sources**
- JSON Web Token (JWT): https://supabase.com/docs/guides/auth/jwts
- JWT signing keys: https://supabase.com/docs/guides/auth/signing-keys
- Introducing JWT signing keys (blog): https://supabase.com/blog/jwt-signing-keys
- Securing Edge Functions (forwarding the user's token): https://supabase.com/docs/guides/functions/auth
- `getClaims`: https://supabase.com/docs/reference/javascript/auth-getclaims
- Server-side auth guide warning about `getSession`: https://supabase.com/docs/guides/auth/server-side/nextjs
- jose library: https://github.com/panva/jose
- Netlify Functions: https://docs.netlify.com/functions/overview/

## Facts
- Supabase supports **asymmetric JWT signing keys** (ES256/RS256). Public keys are published at **`https://<project-ref>.supabase.co/auth/v1/.well-known/jwks.json`**. One Supabase feature page shows `/auth/v1/jwks`; check the path on our project before hard-coding. The endpoint returns no keys if the project still uses the legacy shared-secret (HS256) key.
- After a key rotation the previous public key stays in the JWKS, so existing tokens still verify.
- Supabase recommends not implementing signature checks yourself: use `supabase.auth.getClaims()` or a well-known JWT library (for example `jose` with `createRemoteJWKSet` + `jwtVerify`, checking issuer and algorithms).
- `getClaims()` verifies against the JWKS for asymmetric tokens and falls back to `getUser()` for symmetric ones. It is only for tokens issued by Supabase Auth.
- `getUser(jwt)` asks the Auth server to validate the token (network call per request).
- **Never trust `getSession()` on a server**; it reads storage that may not be authentic.
- Claims of interest: `sub` (user id), `aud` (`authenticated`), `role` (Postgres role, `authenticated`; **not** our app role), `exp`, `iss` (`<project-url>/auth/v1`), `session_id`, `aal`.

## Our check, in every Function, on every request (`docs/decisions/0003`)
1. Read `Authorization: Bearer <token>`; missing or malformed → **401**.
2. Verify the token: signature via JWKS (pinned algorithms ES256/RS256), `iss` = `${SUPABASE_URL}/auth/v1`, `aud` = `authenticated`, `exp` in the future. Fail → **401**.
3. Create a Supabase client with the publishable key and the caller's token; `select role from profiles where id = sub` (RLS returns only their own row). No row → **403**.
4. Role not in the endpoint's allow list → **403**. Admin endpoints allow only `super_admin`.
5. For high-risk actions (Approve changes) also call `auth.getUser(token)` so a deleted or banned user is rejected before the token expires.
6. Never read a role from the request body, query string, headers other than `Authorization`, the JWT's `role` claim, or `user_metadata`.
7. Responses: generic error bodies, `Cache-Control: no-store`, no CORS headers (same-origin only), never log tokens.

Wrap this once (`withRole([...], handler)`) and export every handler through it; a test checks that every file in `netlify/functions/` does so. See `examples/netlify-function-guard.example.mjs`.

## Known gap
A locally verified JWT stays valid until `exp` even after logout. Mitigation: short JWT expiry, step 5 for high-risk actions, and the role read in step 3 (PostgREST re-validates the token server-side).
