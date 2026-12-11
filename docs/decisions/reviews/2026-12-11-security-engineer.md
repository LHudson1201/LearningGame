# Review: ADRs 0001–0008 — security-engineer (Zara), 2026-12-11

Read-only review. No SQL or code was run.

**Verdicts:** 0001–0005 and 0007: Accept with changes. 0006: Accept. 0008: Accept, choosing Option A.

## Required changes
1. **0003 §5 and build plan Phase 3:** call `auth.getUser(token)` on every admin request, not only high-risk ones, and require `user.id === claims.sub`.
2. **0002 and security.md §11:** MFA (`aal2`) is mandatory for super_admin and enforced in `withRole`. Approve changes can ship code. This closes T4 and T14.
3. **0005 and Open Q7:** move `/admin/` to a separate origin before Phase 3. Same-origin localStorage means any XSS in the kids' area could read a super_admin token.
4. **0004, account deletion:** at launch the owner deletes accounts by hand (Option B). If a self-delete function is adopted later, restrict it to the caller's own uid and require a fresh sign-in. The "no service_role" grep test must exempt the SQL guard text.
5. **profiles-rls.sql.md and security.md §8:**
   - Add a denial test that proves the trigger layer by temporarily granting UPDATE.
   - Add a test that a failing `handle_new_user` doesn't block sign-ups.
   - Run both on `supabase start` before 0002 is accepted.
6. **0001:** decide on leaked-password protection and CAPTCHA before launch. Verify how Supabase links a Google identity to an existing email account with the same address (an account pre-hijack risk).
7. **0007:** add a short idle timeout on grown-up pages, because the parent session sits on a device the child holds. Keep the fresh sign-in for destructive actions.
8. **0005 headers [verify]:** check on a deploy preview how Netlify merges overlapping `[[headers]]` rules.

## Missing from the threat list (security.md §4)
- Google and email account pre-hijack or linking.
- Prompt injection: untrusted agent or AI output reaching Approve. Needs branch protection and a human diff review.
- The GitHub token's reach: merge to main means deploy to production.
- Supply chain: npm packages and the self-hosted copy of supabase-js.
- Netlify environment variables leaking through deploy previews or build logs.
- Takeover of the owner's Supabase or Netlify account.
- Interception of password-reset emails.
- Cost and abuse of the AI chat endpoint.
- A child using a parent session left open on a shared device.

## Token check
Do both:
- **JWKS verification first.** It's cheap, rejects junk without calling Supabase Auth, and pins the signing algorithms.
- **Then `getUser` on every request.** JWKS alone leaves a logged-out or banned user's token valid until it expires [verify].

Reading the role from `profiles` with the caller's token and the publishable key is right. RLS limits the query to the caller's own row, and no secret key is needed. Never use the JWT `role` claim, which is the Postgres role, not the app role. Always filter with `.eq('id', claims.sub)`.

Unverified: the JWKS path, how `getUser` behaves after sign-out, Netlify function rate limits, Supabase's default grants, and the `request.jwt.claims` setting.
