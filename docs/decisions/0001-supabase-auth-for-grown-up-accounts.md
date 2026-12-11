# 0001. Use Supabase Auth for grown-up accounts; children never get accounts

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `privacy-compliance-counsel`, `security-engineer`, `supabase-auth-engineer`

## Context
The owner wants a parent log-in section: parents can create an account and log in with email and password (sign up, log in, log out, forgot password) or **Continue with Google**. Today Cosmo's Star Academy has no accounts, no server and no network calls; kids' progress is only in the browser's localStorage (`docs/app.md`). The app is directed at children under 13, so COPPA applies, including the 2025 amendments (compliance date April 22, 2026) (`docs/learning-science-and-game-design.md` §7). That doc already recommends "a parent account plus child profiles with nicknames and avatars only".

## Options considered
1. **Supabase Auth** (hosted): email/password and Google built in, Postgres with row level security for roles, works from a static site with a public key. Chosen by the owner.
2. Netlify Identity: simpler but limited roles model and no Postgres RLS. *(Not evaluated in depth.)*
3. Build our own auth: more risk, no benefit.

## Decision
- Use **Supabase Auth** for **grown-up accounts only**: parents (role `user`) and the project owner (role `super_admin`, see 0002).
- Sign-in methods: **email + password** (`signUp`, `signInWithPassword`, `signOut`, `resetPasswordForEmail` → `updateUser`) and **Continue with Google** (`signInWithOAuth({ provider: 'google' })`), with the PKCE flow.
- **Children never get accounts, never log in and never see a login screen.** Kid players stay nickname + avatar + grade in localStorage, as today.
- **This phase stores no child data on the server.** A parent account holds only what Supabase Auth needs (email, password hash or Google identity) plus a `profiles` row (`id`, `role`, `created_at`). Syncing children's progress to the cloud is **out of scope** and would need a new ADR and full COPPA verifiable-parental-consent review.
- The parent area is reached from the kids' area only through the existing grown-ups gate (0005), and says it is for parents and guardians (18+).
- Email confirmation on; custom SMTP before launch; generic responses on password reset (no account enumeration).

## Consequences
- The app gains its first network calls and its first third-party processors (Supabase; Google for those who choose it). Privacy notice, data inventory, retention policy and the written security program (`docs/security.md`) must be updated before launch.
- Google sign-in sends Supabase the parent's email, name and profile picture URL (default scopes); Supabase stores them in `auth.users`/`auth.identities`. Must be disclosed; we don't copy them into our tables.
- Parents need a way to delete their account (see 0004 for the trade-off without a secret key).

## Open questions (owner / counsel)
- Counsel: confirm that a parent-only account with no child data on the server does not by itself trigger verifiable parental consent, and what the privacy notice must say. *(Guidance, not legal advice.)*
- Counsel: Supabase and Google as processors: data processing terms, data region, retention of auth logs.
- Owner: account retention period for inactive accounts (proposal: delete after 24 months inactive, with email notice).
- Owner: what parents get from an account in Phase 2 (the plan assumes: account page, privacy controls, later features). If there is no parent benefit yet, consider shipping the admin login first.


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- Put the grown-ups gate in front of first-launch sign-up; add an "I am a parent or guardian, 18+" statement and tell parents not to use a child's Google account (privacy).
- Disclose the name and picture URL that come with Google sign-in; never display or copy them; set how long auth logs are kept (privacy).
- Decide on leaked-password protection and CAPTCHA before launch. Verify how Supabase links a Google identity to an existing email account with the same address, an account pre-hijack risk (security).

## Sources
- `docs/learning-science-and-game-design.md` §7; `docs/app.md`
- Supabase Auth: https://supabase.com/docs/guides/auth ; Password-based Auth: https://supabase.com/docs/guides/auth/passwords ; Login with Google: https://supabase.com/docs/guides/auth/social-login/auth-google
- FTC COPPA Rule and 2025 amendments: https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- Notes: `knowledge/supabase-auth-engineer/01`–`03`
