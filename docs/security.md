# Security and privacy: written information security program (draft)

**Status:** Draft, 2026-12-11. Covers the current offline app and the **planned** grown-up sign-in (Supabase Auth), child profiles, robot avatars and super_admin features. Nothing in the planned sections is built yet (see [`build-plan.md`](./build-plan.md)).

The 2025 COPPA amendments require a **written information security program** with a responsible person, risk assessments and regular testing, plus a written data retention policy (`docs/learning-science-and-game-design.md` §7). This file is the start of that program. It is guidance for the team, not legal advice; `privacy-compliance-counsel` and a qualified human must review it before launch.

**Reviews still required:** `security-engineer` (owner of this document), `privacy-compliance-counsel`, `supabase-auth-engineer`. This draft was written by the orchestrator without those agents being callable in that session.

---

## 1. Responsible person and review cycle
- **Program owner:** _to be named by the project owner_ (a person, not an agent).
- **Reviews:** at every phase gate in the build plan, after any incident, and at least once a year.
- **Change log:** at the bottom of this file.

## 2. Data inventory
| Data | Where | Who | Collected now? | Notes |
|---|---|---|---|---|
| Child profile: nickname, grade, robot avatar settings (style, color codes), progress, stickers | Browser localStorage on the family's device | Child (set up by parent) | **Yes** (avatar codes planned, Phase 2) | Never leaves the device (ADR 0008 Option A). No real names, photos, birthdates or ages. Deletable in grown-up screens |
| "Device is set up" flag: account id (uuid) and date | Browser localStorage | Parent | Planned (Phase 2) | No email or tokens; read by the kids' area (ADR 0007) |
| Parent email, password hash | Supabase `auth.users` | Parent | Planned (Phase 2) | Hashing by Supabase |
| Google identity (email, name, picture URL, Google user id) | Supabase `auth.users` / `auth.identities` | Parent choosing Google | Planned (Phase 2) | Default scopes only; disclose in privacy notice |
| `profiles` row (`id`, `role`, `created_at`) | Supabase `public.profiles` | Parent / owner | Planned (Phase 2) | No email or name copied here |
| Auth logs (IP, user agent, timestamps) | Supabase | Parent | Planned (Phase 2) | Retention set by Supabase plan; confirm |
| Session tokens | Browser localStorage (`/account/`, `/admin/`) | Parent / owner | Planned (Phase 2) | Never sent to or read by the kids' area |
| Admin chat with agents, change approvals | Netlify Functions → AI provider / GitHub | Owner only | Planned (Phase 3) | **Must never contain children's or parents' personal data** |
| Child profiles and progress in Supabase | `public.child_profiles` (+ progress) | Child, via parent | **Not planned** (Phase 4 option) | Only after counsel approves VPC, notice, retention, deletion (ADR 0008 Option B) |

Children's personal information is **not** sent to any server in Phases 2–3. Children never get logins.

## 3. Trust boundaries
```
[First launch] --> [Grown-ups /account/: sign in or create account] --HTTPS--> Supabase Auth + PostgREST (publishable key, RLS)
                         |                                         \--> Google OAuth (full-page redirect via Supabase)
                         | sets local "device set up" flag; parent creates child profiles (on device)
                         v
[Kid mode /]  --(no network, no tokens)--  device localStorage (profiles, avatars, progress)
        |
   grown-ups gate (adult math question); re-sign-in for deletes and account changes
        v
[Grown-up screens]   [Admin area /admin/ (super_admin)] --HTTPS + Bearer JWT--> Netlify Functions
                                                     |--> Supabase (as the caller, RLS)
                                                     |--> AI provider / GitHub (Phase 3; server-only secrets)
```

## 4. Threat model (planned)
| # | Threat | Where | Control | Owner |
|---|---|---|---|---|
| T1 | User makes themselves `super_admin` | `profiles` | No update/insert policy, no update grant, role-guard trigger; super_admin only via SQL editor (ADR 0002) | supabase-auth-engineer |
| T2 | Function trusts a role from the client | Functions | Role read from `profiles` every request; never from body, JWT `role` claim or `user_metadata` (ADR 0003) | backend-engineer |
| T3 | Forged or expired token | Functions | JWKS signature + `iss` + `aud` + `exp` checks; pinned algorithms (ADR 0003) | supabase-auth-engineer |
| T4 | Stolen token used after logout | Functions | JWT expiry ≤ 1 h; `getUser` re-check for high-risk actions; MFA for super_admin (open) | security-engineer |
| T5 | Secret key leak bypasses RLS | Repo, browser, env | No secret key exists (ADR 0004); build test greps for `sb_secret_`/`service_role` | devops-engineer |
| T6 | Reading other parents' rows | PostgREST | RLS on every table; denial tests (§8) | supabase-auth-engineer |
| T7 | XSS steals the parent session | `/account/`, `/admin/` | Strict CSP (`script-src 'self'`), no `innerHTML`/`eval` (existing tests), self-hosted pinned supabase-js (ADR 0006); separate origin later (ADR 0005) | security-engineer |
| T8 | Kids' area starts making network calls | `/` | Existing no-network test kept for the kids' area; smoke test asserts zero requests during play (ADR 0005) | qa-engineer |
| T9 | Open redirect / token sent to a lookalike site | Supabase redirect allow list | Exact URLs; wildcards only for hosts we control; Site URL = production (no wildcard) | devops-engineer |
| T10 | Account enumeration and brute force | Sign-in, reset | Generic messages; Supabase rate limits; CAPTCHA if abuse appears (open) | supabase-auth-engineer |
| T11 | Child reaches sign-in, Google sign-in or grown-up screens | Kid mode | Sign-in only at first launch (grown-up) and behind the grown-ups gate; no prompts in kid screens; re-sign-in for destructive actions (ADR 0007) | child-ux-designer |
| T12 | Service worker caches authenticated pages or API data | `sw.js` | Network-only for `/account/`, `/admin/`, `/.netlify/functions/`, Supabase | game-client-engineer |
| T13 | Personal data pasted into admin chat sent to an AI provider | Phase 3 | Policy + UI warning; no data access from chat Functions; provider terms reviewed | privacy-compliance-counsel |
| T14 | "Approve changes" abused to push code | Phase 3 | super_admin only, `getUser` re-check, MFA (required, ADR 0002 review), audit log, changes go through PR review, least-privilege GitHub token | security-engineer |
| T15 | Supabase/Google/Netlify vendor incident | Vendors | Vendor review (§7); incident plan (§9) | security-engineer |
| T16 | Child locked out or interrupted when the session expires offline | Kid mode | Kid mode needs no session or network; never interrupt a mission (ADR 0007) | game-client-engineer |
| T17 | Child enters real name or other personal info as a nickname | Child profile | Parent creates profiles; hint "use a nickname"; length limit; no free text elsewhere; data stays on device | child-ux-designer |
| T18 | Someone edits localStorage to skip the sign-in gate | Kid mode | Accepted: the gate is a consent/product boundary, not a security boundary; no server data is reachable from kid mode | security-engineer |
| T19 | Account pre-hijack: Google identity linked to an existing email account with the same address | Sign-in | Verify Supabase's identity-linking behavior; require email confirmation (ADR 0001 review) | supabase-auth-engineer |
| T20 | Prompt injection: untrusted agent or AI output reaches "Approve changes" | Phase 3 | Branch protection; a human reviews the diff; Approve never auto-merges | security-engineer |
| T21 | GitHub token reach: merge to main means deploy to production | Phase 3 | Fine-grained token for one repo; PRs only, no direct push; protected main | devops-engineer |
| T22 | Supply chain: npm packages or the self-hosted supabase-js | Build | Pinned versions with checksums; lockfile review; minimal dependencies (ADR 0006) | security-engineer |
| T23 | Environment variables leak through deploy previews or build logs | Netlify | Scope variables to production; never log them; previews without admin access | devops-engineer |
| T24 | Takeover of the owner's Supabase, Netlify, Google Cloud or GitHub account | Vendors | MFA on every owner account; recovery codes stored offline | owner |
| T25 | Password-reset email intercepted | Reset | Short link lifetime; generic messages; custom SMTP with SPF/DKIM | supabase-auth-engineer |
| T26 | Cost or abuse of the AI chat endpoint | Phase 3 | super_admin only; rate and spend limits | backend-engineer |
| T27 | A child uses a parent session left open on a shared device | Grown-up pages | Short idle timeout on grown-up pages; fresh sign-in for destructive actions (ADR 0007 review) | child-ux-designer |
| T28 | Netlify request logs record children's IP addresses while they play | Hosting | Disclose in the privacy policy; set retention; counsel to confirm the internal-operations exception (privacy review) | privacy-compliance-counsel |

## 5. Controls
**Authentication (ADR 0001):** Supabase Auth; email confirmation on; custom SMTP before launch; PKCE flow; minimum password length (proposal 10+), leaked-password protection if the plan allows; generic reset messages; Google with default scopes only.

**App gate and kid mode (ADR 0007):** sign-in required once per device; kid mode offline-capable and never interrupted; grown-ups gate for grown-up screens; re-sign-in for delete child, delete all data, delete account, change email or password; auto-return to kid mode after inactivity.

**Authorization (ADRs 0002, 0003):** roles `user` (default) and `super_admin` in `public.profiles`; RLS read-own-row; super_admin only via the SQL editor; every Function wrapped in `withRole`, deny by default, 401/403, same-origin only, `Cache-Control: no-store`.

**Keys and secrets (ADR 0004):**
- Allowed in the browser and repo: Supabase project URL, publishable key.
- **Never used:** Supabase secret key, legacy `service_role` key.
- Google OAuth client secret: only in the Supabase dashboard.
- Phase 3 secrets (AI provider key, GitHub token): only in Netlify environment variables scoped to Functions; separate ADR; rotation procedure; never in the repo, knowledge folders or chat.

**Browser hardening (ADR 0005):** keep the current headers in `netlify.toml` for `/*`. For `/account/*` and `/admin/*` only, extend `connect-src` with `https://theaohgwehultqzpbvmg.supabase.co`. Keep `frame-ancestors 'none'`, `form-action 'self'`, `Referrer-Policy: no-referrer`.

**Child data minimization (ADRs 0008, 0009):** nickname, grade, avatar enum codes and progress only; on the device; no photos, real names, birthdates, ages, voice or location; avatar settings are codes, not images.

**Logging:** no tokens, passwords, emails or request bodies in Function logs. Record admin actions (who, what, when) in an audit log (Phase 3 design).

## 6. Data retention (to be confirmed by counsel and owner)
- Parent accounts: delete after 24 months inactive (proposal), with notice.
- On a parent's deletion request: delete the auth user (cascade deletes `profiles`) within 30 days (proposal); see ADR 0004 for how without a secret key. Kid data on the device is deleted by the parent in grown-up screens; the account page reminds them.
- Children's on-device data: deleted by the parent in grown-up screens (exists today).
- If Phase 4 is ever approved: child rows cascade-delete with the parent account and follow the same inactivity limit.

## 7. Vendors
| Vendor | Use | Data | To review |
|---|---|---|---|
| Netlify | Hosting, Functions, env vars | Request logs, IPs | DPA, log retention |
| Supabase | Auth, Postgres | Parent email, Google identity, auth logs | DPA, data region, SOC 2 report, log retention, MFA on the owner's Supabase account |
| Google | Optional sign-in | Parent's Google identity | OAuth consent screen, privacy policy link |
| supabase-js, jose (npm) | Libraries | — | Pinned versions, licence, `npm audit` |
| AI provider, GitHub (Phase 3) | Admin chat, change approval | Owner prompts, repo content | Terms, data use, token scopes |

## 8. Testing (planned)
Before Phase 2 ships, `qa-engineer` and `supabase-auth-engineer` run and record:
1. RLS denial tests: other user's row, role update, insert with role, delete, anon access (`knowledge/supabase-auth-engineer/examples/profiles-rls.sql.md`).
2. Function tests (Phase 3): no token, malformed, forged signature, wrong issuer, wrong audience, expired, valid `user` on an admin endpoint (403), deleted user (401/403), valid `super_admin` (200).
3. Static checks in `npm test`: the guardrail table in ADR 0005, plus "no `sb_secret_`/`service_role`".
4. Header check on a deploy preview: `/` CSP unchanged; `/account/` CSP includes only the Supabase origin.
5. Manual: sign up, confirm email, log in, log out, forgot password on the same and on a different device, Google sign-in, Google cancel.
6. Kid mode: works with the network off and with an expired session; a mission is never interrupted; no grown-up screen without the gate; re-sign-in required for destructive actions; zero network requests during play.

## 9. Incident response (outline)
1. Contain: rotate the affected key or secret (publishable key, Google client secret, Phase 3 tokens); sign out all sessions if needed; disable the Function.
2. Assess: what data, whose, how many; check Supabase and Netlify logs.
3. Notify: owner, counsel; parents and regulators as the law requires (counsel decides).
4. Fix and review: root cause, test added, this document updated.

## 10. Questions for privacy counsel (guidance, not legal advice)
1. With the parent account gating the app and child data only on the device (ADR 0008 A), what notice and consent duties apply?
2. If child profiles move to Supabase (ADR 0008 B): which verifiable parental consent method; is nickname + grade + progress linked to a parent email personal information (plan as yes); required direct notice; retention.
3. Google sign-in: disclosure of the identity data Supabase stores; Google's consent-screen requirements.
4. Processor terms for Supabase and Netlify; data region.

## 11. Open items
- Name the program owner (§1).
- MFA for `super_admin`; CAPTCHA on sign-up.
- Retention periods (§6) and counsel review of the privacy notice.
- Confirm all items marked [verify] / [uncertain] in `knowledge/supabase-auth-engineer/`.

## Change log
- 2026-12-11: expert reviews added threats T19–T28, made MFA required for super_admin, and require `getUser` on every admin request. See `docs/decisions/reviews/`.
- 2026-12-11: first draft (orchestrator), including the sign-in gate, child profiles and avatar data; for review by security-engineer and privacy-compliance-counsel.

## Sources
- `docs/learning-science-and-game-design.md` §7; `docs/app.md`; `netlify.toml`; `tests/app.test.js`; `docs/decisions/`
- FTC COPPA Rule (2025 amendments): https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- Supabase docs (see `knowledge/supabase-auth-engineer/` for each page and the date checked)
