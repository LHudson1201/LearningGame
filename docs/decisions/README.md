# Decision records (ADRs)

Each file records one architecture or policy decision: the context, the options, what we chose, and the consequences. New decisions get the next number. To change a decision, write a new ADR that **supersedes** the old one and update the old one's status; don't rewrite history.

**Status values:** Proposed (waiting for the owner's approval) · Accepted · Superseded by NNNN · Rejected.

| # | Decision | Status | Date |
|---|---|---|---|
| [0001](./0001-supabase-auth-for-grown-up-accounts.md) | Use Supabase Auth for grown-up accounts only (email + password, Continue with Google); children never get accounts | Proposed | 2026-12-11 |
| [0002](./0002-roles-and-super-admin.md) | `profiles` table with a `role` column (`user` default, `super_admin`); RLS read-own-row; users can never change their role | Proposed | 2026-12-11 |
| [0003](./0003-netlify-functions-verify-token-and-role.md) | Every Netlify Function verifies the Supabase access token and reads the role from `profiles` on every request | Proposed | 2026-12-11 |
| [0004](./0004-publishable-key-only.md) | Use only the project URL and the publishable key; never the secret key | Proposed | 2026-12-11 |
| [0005](./0005-separate-grown-ups-area.md) | Keep the kids' play area free of accounts, tokens and network calls; the grown-ups and admin areas are separate | Proposed | 2026-12-11 |
| [0006](./0006-self-host-pinned-supabase-js.md) | Self-host a pinned supabase-js build in the grown-ups area only; no CDN | Proposed | 2026-12-11 |

All six are **Proposed**: the owner must accept them before Phase 2 of [`docs/build-plan.md`](../build-plan.md) starts. Open questions are listed in each ADR and in the build plan.

## How these were made
Written by the orchestrator (Atlas) on 2026-12-11 from the user's requirements, `docs/learning-science-and-game-design.md` §7 (COPPA), `docs/app.md`, `netlify.toml`, `tests/app.test.js`, and notes on the official Supabase pages in `knowledge/supabase-auth-engineer/`. In that session the expert subagents could not be called and supabase.com could not be fetched directly, so **`security-engineer`, `privacy-compliance-counsel` and `supabase-auth-engineer` must review these ADRs before they are accepted** (required review gate in `CLAUDE.md`).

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
