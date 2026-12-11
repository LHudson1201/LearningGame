# 0006. Self-host a pinned supabase-js build in the grown-ups area only

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `security-engineer`, `devops-engineer`, `game-client-engineer`, `ip-contracts-counsel` (licence notice)

## Context
The app has no build step and no runtime dependencies (`CLAUDE.md`, "Working on the app"), and its CSP is `script-src 'self'`. supabase-js is normally installed from npm with a bundler or loaded from a CDN.

## Options considered
1. **Vendor a pinned ESM build** of `@supabase/supabase-js` into `app/account/vendor/` (and reuse it from `/admin/`), updated deliberately (chosen).
2. Load from a CDN (`esm.sh`, jsDelivr): rejected; third-party script origin, breaks `script-src 'self'` and the no-external-URL rule.
3. Add a bundler build step: more moving parts; revisit if the grown-ups area grows.
4. Call the Supabase Auth REST API with `fetch` directly: no dependency, but we'd re-implement PKCE, refresh and storage; higher risk.

## Decision
- Pin an exact supabase-js v2 version; record version, source URL and SHA-256 of the vendored file in `app/account/vendor/README.md` (Phase 2); keep the MIT licence notice.
- Only `/account/` and `/admin/` pages load it. The kids' area never does (0005).
- Netlify Functions use npm packages (`@supabase/supabase-js`, `jose`) with a lockfile; `npm audit` in CI.
- Update procedure: read the changelog, re-vendor, re-run the auth tests, bump `sw.js` `VERSION`.

## Consequences
- One third-party file in the site, reviewed and pinned. Vendor-risk entry in `docs/security.md`.
- The "no runtime dependencies" rule in `CLAUDE.md` gets a named exception when Phase 2 is approved.


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- Accepted by security without changes. Supply-chain risk for the self-hosted copy is added to the threat list.

## Sources
- supabase-js: https://github.com/supabase/supabase-js
- `docs/app.md`; `netlify.toml`
