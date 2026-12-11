# Build plan

**Status:** 2026-12-11. Phase 0 is built. **Phases 1–3 (grown-up accounts and super_admin features) are planned, not built.** Don't write app code, Functions or migrations for a phase until the owner approves it here.

| Phase | What | Status |
|---|---|---|
| 0 | Kids' PWA: Cosmo's Star Academy, offline, no accounts (`docs/app.md`) | **Built** |
| 1 | Decisions, security program, owner setup for Supabase and Google | **In progress** (planning) |
| 2 | Grown-up accounts: sign up, log in, log out, forgot password, Continue with Google, `profiles` with roles | Planned |
| 3 | super_admin features: Agents page, chat with agents, Approve changes, role-checked Netlify Functions | Planned |
| Later | Anything storing children's data on a server (cloud sync of progress, multi-device) | **Not planned**; needs new ADRs and full COPPA consent design |

---

## Phase 1: decide and set up (no app code)
**Deliverables**
- ADRs 0001–0006 in [`docs/decisions/`](./decisions/README.md) reviewed and accepted.
- [`docs/security.md`](./security.md) reviewed by `security-engineer` and `privacy-compliance-counsel`; program owner named.
- Agent `supabase-auth-engineer` (Quinn) with skills `supabase-auth`, `supabase-row-level-security` and notes in `knowledge/supabase-auth-engineer/` (done 2026-12-11; notes need re-verification against live supabase.com pages).

**Owner tasks** (none of these values go in the repo except the URL and publishable key):
1. Create a Supabase project (choose region); turn on MFA for your Supabase dashboard account.
2. Confirm the project uses **asymmetric JWT signing keys** and **publishable/secret API keys**; note the project URL and publishable key. Don't copy the secret key anywhere.
3. Auth settings: Site URL = production URL; redirect allow list (exact `/account/` and `/account/reset-password.html` for production and `http://localhost:8080`); email confirmation on; JWT expiry ≤ 1 h; custom SMTP; email templates in plain, friendly parent language.
4. Google Cloud: OAuth consent screen (app name, support email, privacy policy URL), Web OAuth client with origins = production + localhost, redirect URI = `https://<project-ref>.supabase.co/auth/v1/callback`; paste client ID/secret into Supabase → Providers → Google.
5. Netlify env vars: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`.
6. Decide the open questions below.

**Exit:** ADRs accepted; counsel and security sign-off on the plan; owner setup done.

## Phase 2: grown-up accounts
**Scope**
- `/account/` pages: sign up, log in, log out, forgot password, reset password, Continue with Google, a simple account page (email, sign-in method, log out, delete account, privacy notice link).
- Entry only from inside the existing **grown-ups gate**; nothing in kid screens.
- `public.profiles` with RLS and role guard (ADR 0002), applied by the owner in the Supabase SQL editor from a reviewed script.
- Self-hosted pinned supabase-js in `app/account/vendor/` (ADR 0006).
- `netlify.toml`: path-scoped CSP for `/account/*` (and `/admin/*`) adding only the Supabase origin; `/*` unchanged (ADR 0005).
- `sw.js`: network-only for account/admin paths and functions.
- Account deletion path (ADR 0004 option A or B, decided in Phase 1).

**Test guardrails** (change `tests/app.test.js` in this phase, not before): see the table in ADR 0005. In short: the no-network/no-external-URL rules stay for the kids' area; account/admin may talk only to the Supabase URL and same-origin Functions; no secret-key strings; kids' area never imports account/admin code; `/*` CSP unchanged; smoke test asserts zero network requests during play.

**Owners:** `supabase-auth-engineer` (lead), `game-client-engineer` (pages, SW), `child-ux-designer` (parent screens, gate entry), `devops-engineer` (headers, env), `qa-engineer` (tests), reviews by `security-engineer` and `privacy-compliance-counsel` (required gate), `customer-support-lead` (help text for reset and deletion).

**Exit:** all denial tests in `docs/security.md` §8 pass against a staging project and are recorded; privacy notice updated and approved; `docs/app.md` and `CLAUDE.md` updated to describe the exceptions to the no-network rule.

## Phase 3: super_admin features (planned admin area)
None of these exist yet. They are **owner-only tools**, not parent or child features.
- **Agents page** (`/admin/agents`): lists the expert team (from the repo's agent files) and their status.
- **Chat with agents**: the owner sends a question; a Netlify Function runs it against the AI provider with the team's prompts and returns the answer.
- **Approve changes**: the owner reviews proposed changes (for example a branch or PR from an agent run) and approves; a Function merges or comments through the GitHub API.

**Rules**
- `/admin/` UI shows only to `super_admin`, but **security is server-side**: every Function wrapped in `withRole(['super_admin'], …)` (ADR 0003); Approve changes also re-checks with `getUser` and, if adopted, MFA (`aal2`).
- New server-only secrets (AI provider API key, GitHub token with least scope) live only in Netlify env vars. **Needs its own ADR** before Phase 3 starts.
- Chat must never include children's or parents' personal data; the Functions have no access to parent data.
- Test: build fails if any function handler isn't wrapped in `withRole`.

**Owners:** `supabase-auth-engineer`, `backend-engineer`, `security-engineer`, `ai-content-speech-engineer` (chat safeguards), `devops-engineer`, `qa-engineer`; `privacy-compliance-counsel` for AI-provider terms.

## Open questions for the owner
1. Supabase project URL and region; plan (free vs paid affects SMTP limits, leaked-password protection, log retention).
2. Google Cloud OAuth client: who owns it; production domain (custom domain or `*.netlify.app`).
3. Is a server-only secret ever acceptable? Supabase secret key: **no** (ADR 0004). Phase 3 needs an AI provider key and a GitHub token, which are different secrets; confirm they're acceptable in Netlify env vars.
4. Account deletion without a secret key: SQL function (option A) or owner deletes by hand (option B)?
5. MFA required for super_admin? (Recommended.)
6. Do deploy previews need login? (Recommended: no, keep the redirect allow list exact.)
7. Same-site paths now and a separate `account.` origin later, or a separate origin from the start?
8. What parents get from an account in Phase 2 (if nothing yet, ship Phase 3's admin login first).

## Sources
- `docs/app.md`, `docs/learning-science-and-game-design.md` §7, `docs/decisions/`, `docs/security.md`
- Supabase and Google setup notes with official URLs: `knowledge/supabase-auth-engineer/`
