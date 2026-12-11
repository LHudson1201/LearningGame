# Vendored: supabase-js

The grown-ups account page (`app/account/`) loads this copy instead of a CDN, so no third-party script host is involved (ADR 0006).

| | |
|---|---|
| Package | `@supabase/supabase-js` |
| Version | **2.120.0** (pinned) |
| Source | npm registry, `npm pack @supabase/supabase-js@2.120.0`, file `dist/umd/supabase.js` |
| SHA-256 | `41d8bb734a812c41b876a55beb410fe817b5f3910effa2c0cae5199efdd1e474` |
| Size | 222,811 bytes |
| Licence | MIT, copyright (c) 2020 Supabase; full text in `LICENSE.txt` |
| Loaded as | classic script that defines the global `supabase` (used by `../account.js`) |

Checks done when it was added (2026-12-11): there is no `eval(` and no `new Function`, so it runs under the page's CSP without `unsafe-eval`. The only URLs in it are github.com, developer.mozilla.org and localhost; all are in comments or error messages, and none is loaded.

`tests/app.test.js` re-computes the SHA-256 on every build, and the deploy fails if the file changes.

## Updating
1. Run `npm pack @supabase/supabase-js@<version>` in a scratch folder and unpack it.
2. Read the changelog for auth changes.
3. Copy `package/dist/umd/supabase.js` here and copy `package/LICENSE` to `LICENSE.txt`.
4. Search the new file for `eval(` and `new Function`.
5. Update the version and SHA-256 in this file and the hash in `tests/app.test.js`.
6. Run `npm test` and `npm run smoke`, then test sign-in on a deploy preview.
