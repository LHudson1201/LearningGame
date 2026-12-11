# Supabase Auth: overview, sessions, rate limits, email

**Checked:** 2026-12-11, via web-search summaries of the official pages (direct fetch of supabase.com was blocked in this session). Re-verify.

**Sources**
- Auth overview: https://supabase.com/docs/guides/auth
- Sessions: https://supabase.com/docs/guides/auth/sessions
- Auth rate limits: https://supabase.com/docs/guides/auth/rate-limits
- Custom SMTP: https://supabase.com/docs/guides/auth/auth-smtp
- General configuration: https://supabase.com/docs/guides/auth/general-configuration
- Auth server source (Go): https://github.com/supabase/auth

## What matters for LearningGame
- **Users live in `auth.users`** (Supabase-managed schema). App data about a user goes in our own `public.profiles` table linked by `id` (see `05-row-level-security.md`).
- **Access token:** a JWT, short-lived. Lifetime is the project's "JWT expiry" setting; the docs describe access tokens as usually between 5 minutes and 1 hour. A server that verifies the JWT locally will accept it until it expires, even after logout, so keep the expiry short (decision: 1 hour max; consider less for super_admin work).
- **Refresh token:** long-lived, but each can be exchanged only once. With reuse detection on, reusing one revokes the whole token family.
- **Rate limits:** Auth endpoints are rate-limited, by default per client IP; some limits can be changed under Authentication → Rate Limits.
- **Email:** the built-in email sender is for testing: very low limit (reported as 2 emails per hour) and no delivery SLA. **Production needs custom SMTP** for confirmation and password-reset emails. Email templates are editable in the dashboard.
- **Email confirmation:** keep "Confirm email" on, so an address must be proven before the account works. **[from prior knowledge, verify]**: it is on by default for hosted projects.
- **Leaked-password protection** (checks passwords against known breaches) exists as an Auth setting. **[uncertain]**: which plan includes it; check before relying on it.

## Hosted vs our responsibilities
| Supabase does | We must do |
|---|---|
| Store password hashes, issue and refresh tokens, send auth emails, run the Google OAuth exchange | Configure Site URL and redirect allow list, SMTP, email templates, JWT expiry, password rules; write RLS; verify tokens in Functions; write privacy notices |
