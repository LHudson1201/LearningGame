# Decision records (ADRs)

Each file records one architecture or policy decision: the context, the options, what we chose, and the consequences. New decisions get the next number. To change a decision, write a new ADR that **supersedes** the old one and update the old one's status; don't rewrite history.

**Status values:** Proposed (waiting for the owner's approval) · Accepted · Superseded by NNNN · Rejected.

| # | Decision | Status | Date |
|---|---|---|---|
| [0001](./0001-supabase-auth-for-grown-up-accounts.md) | Use Supabase Auth for grown-up accounts only (email + password, Continue with Google); children never get accounts | Proposed (reviewed) | 2026-12-11 |
| [0002](./0002-roles-and-super-admin.md) | `profiles` table with a `role` column (`user` default, `super_admin`); RLS read-own-row; users can never change their role | Proposed (reviewed) | 2026-12-11 |
| [0003](./0003-netlify-functions-verify-token-and-role.md) | Every Netlify Function verifies the Supabase access token and reads the role from `profiles` on every request | Proposed (reviewed) | 2026-12-11 |
| [0004](./0004-publishable-key-only.md) | Use only the project URL and the publishable key; never the secret key | Proposed (reviewed) | 2026-12-11 |
| [0005](./0005-separate-grown-ups-area.md) | Keep the kids' play area free of accounts, tokens and network calls; the grown-ups and admin areas are separate (amended by 0007) | Proposed (reviewed) | 2026-12-11 |
| [0006](./0006-self-host-pinned-supabase-js.md) | Self-host a pinned supabase-js build in the grown-ups area only; no CDN | Proposed (reviewed) | 2026-12-11 |
| [0007](./0007-sign-in-gates-the-app.md) | A grown-up sign-in gates the app; kid mode then runs offline without a login and is never interrupted mid-mission | Proposed (reviewed) | 2026-12-11 |
| [0008](./0008-child-profiles-storage.md) | Child profiles stay on the device in Phase 2; Supabase storage only after counsel approves consent (RLS sketch included) | Proposed (reviewed; Option A recommended) | 2026-12-11 |
| [0009](./0009-kid-built-robot-avatar.md) | Kids build their own robot avatar: "Boy robot" / "Girl robot" / "Just a robot" style and color | Proposed (reviewed) | 2026-12-11 |
| [0010](./0010-original-robot-design-not-astro-bot.md) | An original robot-astronaut design built on Cosmo, not a copy of Astro Bot | Proposed (reviewed) | 2026-12-11 |

All ten are **Proposed**: the owner must accept them before Phase 2 of [`docs/build-plan.md`](../build-plan.md) starts. Open questions are listed in each ADR and in the build plan.

## How these were made
Written by the orchestrator (Atlas) on 2026-12-11 from the owner's requirements, `docs/learning-science-and-game-design.md` (§3 design by age, §6 accessibility, §7 COPPA), `docs/app.md`, `netlify.toml`, `tests/app.test.js`, and notes on the official Supabase pages in `knowledge/supabase-auth-engineer/`. In that session the expert subagents could not be called and supabase.com could not be fetched directly, so the **reviewers named in each ADR must review it before it is accepted** (required review gates in `CLAUDE.md`): at minimum `security-engineer` and `privacy-compliance-counsel` for 0001–0008, `ip-contracts-counsel` and `art-director` for 0010, and the design, early-childhood and bias reviewers for 0009.

## Expert reviews (2026-12-11)
After the draft, these experts reviewed the ADRs in parallel. Each ADR now ends with a **Review outcome** section listing the changes adopted.

| Reviewer | ADRs | File |
|---|---|---|
| security-engineer (Zara) | 0001–0008 | [reviews/2026-12-11-security-engineer.md](./reviews/2026-12-11-security-engineer.md) |
| privacy-compliance-counsel (Catherine) | 0001, 0005, 0007–0009 | [reviews/2026-12-11-privacy-compliance-counsel.md](./reviews/2026-12-11-privacy-compliance-counsel.md) |
| supabase-auth-engineer (Quinn) | 0002–0004 + SQL/JS tests | [reviews/2026-12-11-supabase-auth-engineer.md](./reviews/2026-12-11-supabase-auth-engineer.md) |
| ip-contracts-counsel (Benjamin) | 0010 | [reviews/2026-12-11-ip-contracts-counsel.md](./reviews/2026-12-11-ip-contracts-counsel.md) |
| child-ux-designer (Mei) | 0007, 0009 | [reviews/2026-12-11-child-ux-designer.md](./reviews/2026-12-11-child-ux-designer.md) |

**Where reviewers changed the draft:**
- 0003: `getUser` runs on every admin request, not only high-risk ones.
- 0005: the admin area moves to a separate origin before Phase 3, instead of "subdomain later".
- 0002: MFA for super_admin is mandatory, not optional.
- 0004: accounts are deleted by hand at launch.

**Still to review:** art-director (0010 sketches), early-childhood-specialist, bias-cultural-reviewer and child-development-psychologist (0009), and a run on real Supabase (`supabase start`) for 0002.

## Template
```
# NNNN. Title
- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD
- Deciders: owner (+ reviewing agents)
## Context
## Options considered
## Decision
## Consequences
## Open questions
## Sources
```
