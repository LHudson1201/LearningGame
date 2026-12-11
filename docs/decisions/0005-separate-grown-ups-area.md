# 0005. Keep the kids' play area free of accounts, tokens and network calls

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `security-engineer`, `privacy-compliance-counsel`, `game-client-engineer`, `qa-engineer`, `devops-engineer`, `child-ux-designer`

## Context
Today the whole app is offline-first with no network calls, and `tests/app.test.js` fails the build if any file in `app/` contains an external URL or a `fetch`/`XMLHttpRequest`/`sendBeacon`/`WebSocket` call (except `sw.js`). The CSP in `netlify.toml` sets `connect-src 'self'`. Adding Supabase Auth adds network calls and session tokens. The kids' area must keep its current privacy posture.

## Options considered
1. **Separate paths on the same site** (`/account/` for parents, `/admin/` for the owner) with their own HTML, JS and stricter-scoped headers (chosen for Phase 2).
2. **Separate origin** (for example `account.<domain>` as a second Netlify site or domain): strongest isolation (separate localStorage, CSP and service worker). Recommended once a custom domain exists.
3. Put login inside the kids' area: rejected.

## Decision
- **Kids' play area (`/`, `app/js/**` except the new folders): unchanged.** No Supabase code, no tokens, no network calls, CSP `connect-src 'self'`. It never imports from `/account/` or `/admin/` and never reads `sb-*` keys in localStorage.
- **Grown-ups area `/account/`** (sign up, log in, log out, forgot/reset password, Continue with Google, account page) and **admin area `/admin/`** (super_admin only; Phase 3) have their own entry HTML and JS modules. Only these folders may load the self-hosted supabase-js (0006) and call the Supabase project URL.
- **Entry:** the kids' area links to `/account/` only from inside the existing **grown-ups gate**. No login prompts, banners or links elsewhere in kid screens.
- **Headers:** keep `/*` CSP as is. Add path rules for `/account/*` and `/admin/*` whose CSP adds `connect-src 'self' https://theaohgwehultqzpbvmg.supabase.co`. Google sign-in is a full-page navigation, so it needs no CSP change. **[verify]** how Netlify combines headers when more than one `[[headers]]` rule matches a path; if values are merged, use non-overlapping rules (or `_headers`) and have `qa-engineer` check the real response headers on a deploy preview.
- **Service worker:** must not cache `/account/`, `/admin/`, `/.netlify/functions/` or any Supabase response; network-only for those paths (or limit its scope to the kids' area).
- **Shared device:** a parent's session lives in this origin's localStorage. Mitigations: strict CSP and no `innerHTML`/`eval` (existing tests), "Log out" visible on every grown-ups page, and moving to a separate origin (option 2) when a custom domain is set up.

## Test guardrails (planned; tests are NOT changed in this planning step)
| Today | Planned (Phase 2) |
|---|---|
| No external URLs anywhere in `app/` | Same rule for every file **outside** `app/account/` and `app/admin/`. Inside them, the only external origin allowed is the configured Supabase project URL |
| No `fetch`/XHR/beacon/WebSocket in `app/` (except `sw.js`) | Same rule outside `app/account/` and `app/admin/`. Inside them, `fetch` only to the Supabase URL or same-origin `/.netlify/functions/` |
| — | No kids'-area module imports from `account/`, `admin/` or the supabase-js vendor file |
| — | `/*` CSP in `netlify.toml` still has `connect-src 'self'` and no other origin |
| — | `sb_secret_`, `service_role` and `user_metadata`-based role checks don't appear in app or function code |
| — | Every `netlify/functions/*` handler is wrapped in `withRole` (Phase 3) |
| — | `sw.js` never caches the account/admin paths or functions |
| Smoke test plays three missions | Smoke test also confirms the kids' area makes zero network requests during play |

## Consequences
- Privacy story for parents stays simple: "Your child's play never leaves this device. Grown-up accounts are separate."
- `docs/app.md` and `CLAUDE.md` ("never add network calls") must be updated when Phase 2 is approved, to say the rule applies to the kids' area and name the exceptions.


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- Reword "never leaves this device" / "not sent to any server": hosting (Netlify) logs record IP addresses. Disclose this and set retention (privacy).
- Move `/admin/` to a separate origin before Phase 3. Same-origin storage lets any XSS in the kids' area read a super_admin token (security). Supersedes 'path now, subdomain later' for the admin area.
- Check on a deploy preview how Netlify merges overlapping `[[headers]]` rules (security).

## Sources
- `docs/app.md`; `netlify.toml`; `tests/app.test.js`
- Netlify custom headers: https://docs.netlify.com/routing/headers/
- Supabase redirect URLs: https://supabase.com/docs/guides/auth/redirect-urls
