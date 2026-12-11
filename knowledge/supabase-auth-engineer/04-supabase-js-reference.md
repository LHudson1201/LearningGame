# supabase-js reference: what we use

**Checked:** 2026-12-11, via web-search summaries (direct fetch of supabase.com was blocked). Re-verify against the version we pin.

**Sources**
- JavaScript reference: https://supabase.com/docs/reference/javascript/introduction
- `createClient`: https://supabase.com/docs/reference/javascript/initializing
- `getSession`: https://supabase.com/docs/reference/javascript/auth-getsession
- `getUser`: https://supabase.com/docs/reference/javascript/auth-getuser
- `getClaims`: https://supabase.com/docs/reference/javascript/auth-getclaims
- `exchangeCodeForSession`: https://supabase.com/docs/reference/javascript/auth-exchangecodeforsession
- Package: https://github.com/supabase/supabase-js (MIT licence)

## Browser client (grown-ups area only)
```js
createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});
```
- `flowType` defaults to implicit; PKCE is recommended and is what we use.
- `detectSessionInUrl` handles OAuth and email-link callbacks automatically.
- Session is stored in `localStorage` under an `sb-<project-ref>-auth-token` key **[from prior knowledge, verify]**. The kids' area must never read it (`docs/decisions/0005`).

## Server client (inside a Netlify Function), acting as the caller
```js
createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  global: { headers: { Authorization: `Bearer ${accessToken}` } },
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});
```
Queries then run as the `authenticated` role for that user, so RLS applies. This is Supabase's documented pattern for Edge Functions (https://supabase.com/docs/guides/functions/auth) and it needs **no secret key**.

## Methods
| Method | Where | Use |
|---|---|---|
| `auth.signUp`, `signInWithPassword`, `signInWithOAuth`, `signOut`, `resetPasswordForEmail`, `updateUser` | Browser | Account flows (see 02, 03) |
| `auth.getSession()` | Browser only | Get the current access token to send to our Functions. **Never trust it on a server**: supabase-js itself warns that it reads storage that "may not be authentic" |
| `auth.onAuthStateChange(cb)` | Browser | Update UI on sign-in / sign-out / token refresh |
| `auth.getUser(jwt)` | Server | Asks the Auth server to validate the token and return the user (network call) |
| `auth.getClaims(jwt?)` | Server | Verifies the JWT signature against the project's JWKS (asymmetric keys); falls back to `getUser` for legacy symmetric keys |
| `from('profiles').select('role').eq('id', userId).single()` | Server | Read the caller's role under RLS |

## Packaging rule for this project
The app has no build step and no runtime dependencies, and CSP is `script-src 'self'`. So no CDN script tags: a **pinned, self-hosted ESM build** of supabase-js goes in the grown-ups area only (`docs/decisions/0006`). Netlify Functions install it from npm with a lockfile.
