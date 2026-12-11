# Build plan

**Status:** 2026-12-11. Phase 0 is built. **Phases 1–3 (grown-up sign-in, child profiles, robot avatars and super_admin features) are planned, not built.** Don't write app code, Functions or migrations for a phase until the owner approves it here.

| Phase | What | Status |
|---|---|---|
| 0 | Kids' PWA: Cosmo's Star Academy, offline, no accounts (`docs/app.md`) | **Built** |
| 1 | Decisions, security program, owner setup for Supabase and Google, original Cosmo art direction | **In progress** (planning) |
| 2 | Grown-up sign-in gates the app; parents create child profiles (on device); kid mode; robot avatar builder; `profiles` with roles | **Built** (live sign-in still to test on a deploy preview) |
| 3 | super_admin features: Agents page, chat with agents, Approve changes, role-checked Netlify Functions | Planned |
| 4 (option) | Child profiles and progress stored in Supabase under the parent's account (multi-device) | **Not planned**; only after counsel approves consent (ADR 0008 Option B) |

## The new flow in one picture
```
First launch ──> Grown-ups: sign in / create account (email+password or Google)   [needs internet once]
                     │
                     v
              Grown-up creates child profiles (nickname, grade)                    [stored on this device]
                     │
                     v
              KID MODE: pick your robot ──> build your robot (style, color) ──> star map and missions
                     │                                   [works offline; no login; never interrupted]
              grown-ups gate (adult math question) ──> grown-up screens; re-sign-in for deletes and account changes
```

---

## Phase 1: decide and set up (no app code)
**Deliverables**
- ADRs 0001–0010 in [`docs/decisions/`](./decisions/README.md) reviewed by the named reviewers and accepted by the owner.
- [`docs/security.md`](./security.md) reviewed by `security-engineer` and `privacy-compliance-counsel`; program owner named.
- Agent `supabase-auth-engineer` (Quinn) with skills `supabase-auth`, `supabase-row-level-security` and notes in `knowledge/supabase-auth-engineer/` (done 2026-12-11; notes need re-verification against live supabase.com pages).
- **Art direction for an original Cosmo** (ADR 0010): `art-director` brief and sketches; `ip-contracts-counsel` side-by-side clearance against Astro Bot; trademark check on "Cosmo".

**Owner tasks** (none of these values go in the repo except the URL and publishable key):
1. Create a Supabase project (choose region); turn on MFA for your Supabase dashboard account.
2. Confirm the project uses **asymmetric JWT signing keys** and **publishable/secret API keys**; the project URL is `https://theaohgwehultqzpbvmg.supabase.co` (recorded 2026-12-11); the publishable key is recorded in `knowledge/supabase-auth-engineer/project-settings.md` (2026-12-11). Don't copy the secret key anywhere.
3. Auth settings: Site URL = production URL; redirect allow list (exact `/account/` and `/account/reset-password.html` for production and `http://localhost:8080`); email confirmation on; JWT expiry ≤ 1 h; custom SMTP; email templates in plain, friendly parent language.
4. Google Cloud: OAuth consent screen (app name, support email, privacy policy URL), Web OAuth client with origins = production + localhost, redirect URI = `https://theaohgwehultqzpbvmg.supabase.co/auth/v1/callback`; paste client ID/secret into Supabase → Providers → Google.
5. Netlify env vars: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`.
6. Decide the open questions below.

**Exit:** ADRs accepted; counsel and security sign-off on the plan; owner setup done; Cosmo concept art cleared.

## Phase 2: sign-in gate, child profiles, kid mode, robot avatars
**Status (2026-12-11): built.** See `docs/app.md`. The tests (`npm test`) and the browser smoke test pass. **Still open before release:**
- Live sign-in has not been tested against the real Supabase project (the build environment cannot reach it). Test every flow on a deploy preview.
- ~~The owner runs `supabase/sql/001_profiles.sql`~~ Done on the production project (2026-12-11). Still to do: run the RLS denial tests and record the results.
- Check how Netlify applies the per-path headers on a deploy preview.
- Fill in `app/js/contact.js` (operator name, email, address, phone for the COPPA notice and account deletion), and set log retention periods for Netlify and Supabase in the privacy notice.
- In Supabase, turn on Secure password change and Secure email change (`supabase/README.md`).
- Required reviews below, and counsel review of the privacy notice.

**Sign-in gates the app (ADR 0007)**
- First launch → `/account/`: sign up, log in, log out, forgot password, reset password, Continue with Google. Needs internet once.
- After sign-in the device is "set up" (local flag with the account id only; no email or tokens in the kids' area). Kid mode opens straight to the player picker from then on.
- **Offline / expired session:** kid mode never needs the network or a session; a child is **never kicked out mid-mission**; if the account was deleted or signed out, the app finishes the mission and then asks for a grown-up.
- **Separation:** the only door from kid mode to grown-up screens is the grown-ups gate; **re-sign-in** for deleting a child, deleting all data, deleting the account, changing email or password; grown-up screens auto-return to kid mode after inactivity.
- Players saved before the update are kept after the grown-up signs in.

**Child profiles (ADR 0008, Option A)**
- Parent creates child profiles: nickname (hint: "a nickname, not your child's full name"), grade, robot avatar. **Stored on the device only.** No real names, photos, birthdates or ages. Children never get logins.
- Account page explains that children's data stays on this device and offers delete.

**Robot avatar builder (ADR 0009) and art (ADR 0010)**
- Kid mode: Style (**Boy robot**, **Girl robot**, **Just a robot**) → Color (8 swatches, named aloud, with a pattern cue) → Done; "Surprise me!" button; change any time, free.
- Pre-K/K: tap only, picture choices, everything read aloud, one decision per screen, live preview.
- All colors for all styles; no stereotyped style differences; reviewed by `bias-cultural-reviewer`.
- Extras (helmet, antenna, visor) **not in Phase 2**; add one category later only if playtests and reviewers agree it stays simple.
- **Art direction:** original Cosmo-family robot astronaut, SVG layers (body, style detail, color tint). Keep the genre's appeal (small, rounded, chunky, glowing eyes behind a visor, cheerful) but **not** Astro Bot's look: no white-and-blue default scheme, no matching visor shape or blue LED eyes, no copied silhouette or poses, never its name. Starting brief: egg-shaped body with a star porthole, wide rounded visor with warm amber lantern eyes, star-tipped antenna, rocket-boot feet, orange-and-teal default palette. `ip-contracts-counsel` clears the final art.

**Accounts back end**
- `public.profiles` with RLS and role guard (ADR 0002), applied by the owner in the Supabase SQL editor from a reviewed script.
- Self-hosted pinned supabase-js in `app/account/vendor/` (ADR 0006).
- `netlify.toml`: path-scoped CSP for `/account/*` (and `/admin/*`) adding only the Supabase origin; `/*` unchanged (ADR 0005).
- `sw.js`: network-only for account/admin paths and functions.
- Account deletion path (ADR 0004 option A or B).

**Test guardrails** (change `tests/app.test.js` in this phase, not before): see the table in ADR 0005, plus: kid mode works with the network off and an expired session; a mission is never interrupted by auth; no grown-up screen is reachable without the gate; every avatar style × color renders with an accessible name and audio; the kids' area reads only the local "set up" flag.

**Owners:** `supabase-auth-engineer` (accounts lead), `game-client-engineer` (pages, kid mode, SW, avatar builder), `child-ux-designer` and `early-childhood-specialist` (flows and Pre-K/K), `game-designer` (avatar builder), `art-director` (Cosmo art), `audio-voice-director` (narration for options), `devops-engineer` (headers, env), `qa-engineer` (tests). **Required reviews:** `security-engineer` + `privacy-compliance-counsel` (data), `bias-cultural-reviewer` (avatar options and art), `child-development-psychologist` (avatar and any reward ties), `ip-contracts-counsel` (art), `customer-support-lead` (help text for sign-in, reset and deletion).

**Exit:** all denial tests in `docs/security.md` §8 pass against a staging project and are recorded; offline/expiry tests pass; privacy notice updated and approved; art cleared; `docs/app.md` and `CLAUDE.md` updated to describe the new flow and the exceptions to the no-network rule.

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

## Phase 4 (option): child data in Supabase
Only if the owner wants multi-device and counsel approves verifiable parental consent, notice, minimization (nickname, grade, avatar codes, progress only), retention and deletion. RLS: a parent reads and writes only their own children's rows (sketch in ADR 0008). Needs a new ADR superseding 0008.

## Expert review changes (2026-12-11)
The ADRs were reviewed (see `docs/decisions/README.md`). Changes that affect this plan:
- **Phase 2:**
  - The grown-ups gate sits in front of first-launch sign-up, with an "I am a parent or guardian, 18+" statement.
  - The grown-up enters only the nickname and grade, then hands the device to the child, who builds the robot.
  - The adult challenge gets harder than the times-table gate, with a lockout after wrong tries.
  - Grown-up pages get an idle timeout.
  - Child profiles stay on the device (ADR 0008 Option A).
  - Avatar styles are stored as neutral codes and kept out of reports and analytics.
  - A privacy policy is published before launch, covering Netlify logs, Supabase and Google.
- **Before Phase 3:**
  - The admin area moves to a separate origin.
  - MFA is required for super_admin.
  - `getUser` runs on every admin request.
  - Branch protection and a human diff review guard Approve changes.
- **Before accepting ADR 0002:** run the RLS denial tests on real Supabase (`supabase start`). They pass on a stand-in Postgres 16.
- **Art:** an original robot built on Cosmo, with amber eyes and an egg body in every color. Run a trademark search on "Cosmo" (Cozmo risk) before launch.

## Open questions for the owner
1. ~~Supabase project URL~~ `https://theaohgwehultqzpbvmg.supabase.co` (given 2026-12-11). Production site `https://cosmosstaracademy.netlify.app` and Google client created (2026-12-11). Still open: region; plan (free vs paid affects SMTP limits, leaked-password protection, log retention).
2. Google Cloud OAuth client: who owns it; production domain (custom domain or `*.netlify.app`).
3. Is a server-only secret ever acceptable? Supabase secret key: **no** (ADR 0004). Phase 3 needs an AI provider key and a GitHub token, which are different secrets; confirm they're acceptable in Netlify env vars.
4. Account deletion without a secret key: SQL function (option A) or owner deletes by hand (option B)?
5. MFA required for super_admin? (Recommended.)
6. Do deploy previews need login? (Recommended: no, keep the redirect allow list exact.)
7. Same-site paths now and a separate `account.` origin later, or a separate origin from the start?
8. Child profiles: on the device (recommended, ADR 0008 A) or in Supabase (B, after counsel)?
9. Avatar: ~~add a third "Just a robot" style?~~ Yes, decided 2026-12-11. Any extras in the first version? (Recommended: none.)
10. A "try one mission" demo before sign-in, for families and app-store reviewers?
11. Approve the original Cosmo design direction instead of an Astro Bot look-alike (ADR 0010).

## Sources
- `docs/app.md`, `docs/learning-science-and-game-design.md` §3, §6, §7, `docs/decisions/`, `docs/security.md`
- Supabase and Google setup notes with official URLs: `knowledge/supabase-auth-engineer/`
