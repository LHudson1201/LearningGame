# Security: written information security program (draft)

**Status:** Draft, 2026-12-11. Covers the current offline app and the **planned** grown-up accounts (Supabase Auth) and super_admin features. Nothing in the planned sections is built yet (see [`build-plan.md`](./build-plan.md)).

The 2025 COPPA amendments require a **written information security program** with a responsible person, risk assessments and regular testing (`docs/learning-science-and-game-design.md` §7). This file is the start of that program. It is guidance for the team, not legal advice; `privacy-compliance-counsel` and a qualified human must review it before launch.

**Reviews still required:** `security-engineer` (owner of this document), `privacy-compliance-counsel`, `supabase-auth-engineer`. This draft was written by the orchestrator without those agents being callable in that session.

---

## 1. Responsible person and review cycle
- **Program owner:** _to be named by the project owner_ (a person, not an agent).
- **Reviews:** at every phase gate in the build plan, after any incident, and at least once a year.
- **Change log:** at the bottom of this file.

## 2. Data inventory
| Data | Where | Who | Collected now? | Notes |
|---|---|---|---|---|
| Child nickname, avatar, grade, progress, stickers | Browser localStorage on the family's device | Child (via parent) | **Yes** | Never leaves the device. Deletable in the grown-ups area |
| Parent email, password hash | Supabase `auth.users` | Parent | Planned (Phase 2) | Hashing by Supabase |
| Google identity (email, name, picture URL, Google user id) | Supabase `auth.users` / `auth.identities` | Parent choosing Google | Planned (Phase 2) | Default scopes only; disclose in privacy notice |
| `profiles` row (`id`, `role`, `created_at`) | Supabase `public.profiles` | Parent / owner | Planned (Phase 2) | No email or name copied here |
| Auth logs (IP, user agent, timestamps) | Supabase | Parent | Planned (Phase 2) | Retention set by Supabase plan; confirm |
| Session tokens | Browser localStorage (`/account/`, `/admin/`) | Parent / owner | Planned (Phase 2) | Never sent to or read by the kids' area |
| Admin chat with agents, change approvals | Netlify Functions → AI provider / GitHub | Owner only | Planned (Phase 3) | **Must never contain children's or parents' personal data** |

Children's personal information is **not** sent to any server in Phases 2–3.

## 3. Trust boundaries
```
[Kids' play area /]  --(no network)--  device localStorage
        |
   grown-ups gate (adult math question)
        v
[Grown-ups area /account/] --HTTPS--> Supabase Auth + PostgREST (publishable key, RLS)
        |                         \--> Google OAuth (full-page redirect via Supabase)
        v
[Admin area /admin/ (super_admin)] --HTTPS + Bearer JWT--> Netlify Functions
                                                     |--> Supabase (as the caller, RLS)
                                                     |--> AI provider / GitHub (Phase 3; server-only secrets)
```

## 4. Threat model (planned auth)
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
| T11 | Child reaches login or Google sign-in | Kids' UI | Login only behind the grown-ups gate; no prompts in kid screens | child-ux-designer |
| T12 | Service worker caches authenticated pages or API data | `sw.js` | Network-only for `/account/`, `/admin/`, `/.netlify/functions/`, Supabase | game-client-engineer |
| T13 | Personal data pasted into admin chat sent to an AI provider | Phase 3 | Policy + UI warning; no data access from chat Functions; provider terms reviewed | privacy-compliance-counsel |
| T14 | "Approve changes" abused to push code | Phase 3 | super_admin only, `getUser` re-check, MFA (recommended), audit log, changes go through PR review, least-privilege GitHub token | security-engineer |
| T15 | Supabase/Google/Netlify vendor incident | Vendors | Vendor review (§7); incident plan (§9) | security-engineer |

## 5. Controls
**Authentication (ADR 0001):** Supabase Auth; email confirmation on; custom SMTP before launch; PKCE flow; minimum password length (proposal 10+), leaked-password protection if the plan allows; generic reset messages; Google with default scopes only.

**Authorization (ADRs 0002, 0003):** roles `user` (default) and `super_admin` in `public.profiles`; RLS read-own-row; super_admin only via the SQL editor; every Function wrapped in `withRole`, deny by default, 401/403, same-origin only, `Cache-Control: no-store`.

**Keys and secrets (ADR 0004):**
- Allowed in the browser and repo: Supabase project URL, publishable key.
- **Never used:** Supabase secret key, legacy `service_role` key.
- Google OAuth client secret: only in the Supabase dashboard.
- Phase 3 secrets (AI provider key, GitHub token): only in Netlify environment variables scoped to Functions; separate ADR; rotation procedure; never in the repo, knowledge folders or chat.

**Browser hardening (ADR 0005):** keep the current headers in `netlify.toml` for `/*`. For `/account/*` and `/admin/*` only, extend `connect-src` with `https://<project-ref>.supabase.co`. Keep `frame-ancestors 'none'`, `form-action 'self'`, `Referrer-Policy: no-referrer`.

**Logging:** no tokens, passwords, emails or request bodies in Function logs. Record admin actions (who, what, when) in an audit log (Phase 3 design).

## 6. Data retention (to be confirmed by counsel and owner)
- Parent accounts: delete after 24 months inactive (proposal), with notice.
- On a parent's deletion request: delete the auth user (cascade deletes `profiles`) within 30 days (proposal); see ADR 0004 for how without a secret key.
- Children's on-device data: deleted by the parent in the grown-ups area (exists today).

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
2. Function tests: no token, malformed, forged signature, wrong issuer, wrong audience, expired, valid `user` on an admin endpoint (403), deleted user (401/403), valid `super_admin` (200).
3. Static checks in `npm test`: the guardrail table in ADR 0005, plus "no `sb_secret_`/`service_role`".
4. Header check on a deploy preview: `/` CSP unchanged; `/account/` CSP includes only the Supabase origin.
5. Manual: sign up, confirm email, log in, log out, forgot password on the same and on a different device, Google sign-in, Google cancel.

## 9. Incident response (outline)
1. Contain: rotate the affected key or secret (publishable key, Google client secret, Phase 3 tokens); sign out all sessions if needed; disable the Function.
2. Assess: what data, whose, how many; check Supabase and Netlify logs.
3. Notify: owner, counsel; parents and regulators as the law requires (counsel decides).
4. Fix and review: root cause, test added, this document updated.

## 10. Open items
- Name the program owner (§1).
- MFA for `super_admin`; CAPTCHA on sign-up.
- Retention periods (§6) and counsel review of the privacy notice.
- Confirm all items marked [verify] / [uncertain] in `knowledge/supabase-auth-engineer/`.

## Change log
- 2026-12-11: first draft (orchestrator), for review by security-engineer and privacy-compliance-counsel.

## Sources
- `docs/learning-science-and-game-design.md` §7; `docs/app.md`; `netlify.toml`; `tests/app.test.js`; `docs/decisions/`
- FTC COPPA Rule (2025 amendments): https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- Supabase docs (see `knowledge/supabase-auth-engineer/` for each page and the date checked)
