# Continue with Google (signInWithOAuth, provider google)

**Checked:** 2026-12-11, via web-search summaries of the official pages (direct fetch of supabase.com was blocked). Re-verify.

**Sources**
- Login with Google: https://supabase.com/docs/guides/auth/social-login/auth-google
- `signInWithOAuth`: https://supabase.com/docs/reference/javascript/auth-signinwithoauth
- Redirect URLs: https://supabase.com/docs/guides/auth/redirect-urls
- PKCE flow: https://supabase.com/docs/guides/auth/sessions/pkce-flow
- Type reference (`SignInWithOAuthCredentials`): https://supabase.github.io/auth-js/v2/types/SignInWithOAuthCredentials.html

## How the flow works
Browser → Supabase Auth → Google consent → Google returns to **`https://<project-ref>.supabase.co/auth/v1/callback`** → Supabase redirects to our `redirectTo` (must be on the allow list) → supabase-js exchanges the `?code=` for a session (PKCE).

## Google Cloud console (owner task)
1. Create an OAuth consent screen (External). App name, support email, **privacy policy URL**, authorized domains. Request only the default scopes: `openid`, `email`, `profile`.
2. Create an OAuth client ID of type **Web application**.
   - **Authorized JavaScript origins:** the production origin (custom domain and/or `https://<site>.netlify.app`) and `http://localhost:8080` for local work.
   - **Authorized redirect URIs:** exactly `https://<project-ref>.supabase.co/auth/v1/callback` (local Supabase CLI: `http://127.0.0.1:54321/auth/v1/callback`). It must match exactly or Google returns `redirect_uri_mismatch`.
3. Copy the client ID and client secret into Supabase → Authentication → Providers → Google. The **Google client secret lives only in the Supabase dashboard**, never in the repo or Netlify. (It is Google's secret, not a Supabase key.)

## Supabase dashboard (owner task)
- **Site URL:** the production URL. Wildcards are not allowed here.
- **Redirect URLs allow list:** exact paths, for example `https://<prod-domain>/account/` and `http://localhost:8080/account/`. Wildcards are allowed in the allow list and Supabase documents a Netlify deploy-preview pattern of the form `https://**--<site-name>.netlify.app/**`; only use a pattern that matches hosts we control, and only if previews need login. `*` matches within a path segment and `**` matches across `.` and `/` (secondary source; verify).

## The call
```js
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: { redirectTo: `${window.location.origin}/account/` },
});
```
Options in the type reference: `redirectTo`, `scopes`, `queryParams` (provider-specific, e.g. Google `access_type`, `prompt`), `skipBrowserRedirect`. We need none except `redirectTo`; we do **not** request offline access or extra scopes.

## Data Google sends (privacy counsel input)
**[from prior knowledge, verify]** With default scopes Supabase receives the Google account's email, email-verified flag, name and profile picture URL and stores them in `auth.users` / `auth.identities` (`raw_user_meta_data`). We can't stop Supabase storing them, so the privacy notice must disclose them; our `profiles` table must not copy them.

## Children
Google accounts for under-13s are supervised (Family Link). The parent area sits behind the grown-ups gate and states it is for parents and guardians only; children never see "Continue with Google".

## Notes
- **[uncertain]** Newer supabase-js docs mention passing a flow ID (`data.flowId` / `sb_flow_id`) to `exchangeCodeForSession`. With `detectSessionInUrl: true` the client handles the exchange itself; confirm against the pinned version.
- Google may require brand verification of the consent screen for a production app showing a logo; basic scopes usually don't need sensitive-scope review. **[verify with Google's current policy]**
