# Email and password: sign up, log in, log out, forgot password

**Checked:** 2026-12-11, via web-search summaries of the official pages (direct fetch of supabase.com was blocked). Re-verify.

**Sources**
- Password-based Auth: https://supabase.com/docs/guides/auth/passwords
- supabase-js `signUp`: https://supabase.com/docs/reference/javascript/auth-signup
- `signInWithPassword`: https://supabase.com/docs/reference/javascript/auth-signinwithpassword
- `signOut`: https://supabase.com/docs/reference/javascript/auth-signout
- `resetPasswordForEmail`: https://supabase.com/docs/reference/javascript/auth-resetpasswordforemail
- `updateUser`: https://supabase.com/docs/reference/javascript/auth-updateuser
- PKCE flow: https://supabase.com/docs/guides/auth/sessions/pkce-flow

## Calls (supabase-js v2)
| Action | Call | Notes |
|---|---|---|
| Sign up | `supabase.auth.signUp({ email, password, options: { emailRedirectTo } })` | `emailRedirectTo` = where the confirmation link lands; must be on the redirect allow list |
| Log in | `supabase.auth.signInWithPassword({ email, password })` | Returns a session; supabase-js stores it (localStorage by default in browsers) |
| Log out | `supabase.auth.signOut()` | **[from prior knowledge, verify]** default scope is `global` (all sessions); `{ scope: 'local' }` signs out only this device. Already-issued access tokens stay valid until they expire |
| Forgot password | `supabase.auth.resetPasswordForEmail(email, { redirectTo })` | The response does not reveal whether the address has an account (prevents user enumeration). Our UI must show the same message either way |
| Set new password | `supabase.auth.updateUser({ password: newPassword })` | Called on the page the reset link opens, once the recovery session exists |

Legacy note: old v1 docs show `supabase.auth.api.resetPasswordForEmail`; that namespace is obsolete. Use `supabase.auth.resetPasswordForEmail`.

## Reset flow we plan to use (PKCE)
1. Parent taps **Forgot password**, enters email → `resetPasswordForEmail(email, { redirectTo: <origin>/account/reset-password.html })`.
2. UI always says: "If an account exists for that email, we sent a link."
3. Link opens `/account/reset-password.html?code=…`; with `flowType: 'pkce'` and `detectSessionInUrl: true` supabase-js exchanges the code for a session.
4. Page asks for the new password (twice) → `updateUser({ password })` → sign out other sessions → back to log in.

**[uncertain]** The `PASSWORD_RECOVERY` event from `onAuthStateChange` appears in older and third-party guides; current main docs found in search don't mention it. Don't depend on it; check the current reference.

**PKCE trade-off:** the code verifier is stored in the browser that asked for the email. Opening the link in a different browser or device fails. The UI must explain "open the link on the same device".

## Rules for us
- Custom SMTP before launch (see `01-auth-overview-and-sessions.md`).
- Minimum password length: decision pending; recommend 10+ and leaked-password protection if the plan includes it.
- Never log emails or passwords in Functions or the browser console.
