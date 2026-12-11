# The app: Cosmo's Star Academy (PWA)

A space-themed learning game for Pre-K through grade 5 that you can install on a phone or tablet. It is a static
Progressive Web App in `app/` and is deployed on Netlify. "Cosmo's Star Academy" is a working name; check the name and
trademark (`ip-contracts-counsel`) before launch.

## First launch and grown-ups (Phase 2)

1. The first time the app opens, Cosmo asks for a grown-up. **Grown-ups: start here** leads to the **grown-ups gate**: a two-digit × one-digit question, sometimes written in words. Three wrong answers lock the gate for a minute.
2. The **account page** (`/account/`) offers sign up (email and password, with an "I am a parent or guardian, 18 or older" statement), log in, forgot and reset password, and **Continue with Google** ("use your own Google account, not your child's"). It needs the internet; kid mode does not.
3. After sign-in the device is **set up**: a local flag holding only the account id and a date (`app/js/setup.js`). Kid mode checks only that this flag exists; it never sees the email address or tokens.
4. The grown-up adds a **player**: a nickname ("a nickname, not your child's full name") and a grade, saved only on this device. Then **Hand the device to your child**.
5. The child builds a **robot**: Style (**Boy robot**, **Girl robot**, **Just a robot**, shown in random order with nothing pre-selected) → Color (8 named swatches, each with its own shape cue) → Done, or **Surprise me!** Each choice is read aloud. The robot can be changed any time from the star map (**My robot**). Styles are stored as neutral codes (`style_a`, `style_b`, `style_c`) and never appear in reports.
6. Deleting a player or all data, and changing the email or password, need a sign-in within the last 5 minutes. Grown-up screens return to kid mode after 5 minutes without input. **Account deletion** is done by hand by the app owner on request (ADR 0004, option B).
7. **Signing out** removes the set-up flag. A child in the middle of a mission finishes it; after that, Cosmo asks for a grown-up. Players saved before Phase 2 are kept and build a robot the next time they play.

The robot art (`app/js/robot.js`) is an original Cosmo-family design (ADR 0010): an egg-shaped body, a star porthole, a wide rounded visor with amber eyes in every color, and a star-tipped antenna. It is drawn as SVG with `createElementNS`.

Live sign-in has not been tested against the real Supabase project from the build environment (its network blocks Supabase). Test it on a deploy preview: sign up, confirm the email, log in, reset the password, use Google, sign out.

## What a child sees

| Destination | Subject | What it practices (by grade, levels 1–5) | Research |
|---|---|---|---|
| 🪐 Number Planet | Math | counting, shapes → facts → place value, money → ×/÷, fractions, area → multi-digit, decimals, volume | `docs/math.md` |
| 🌙 Story Moon | Reading | rhymes, first sounds, read-aloud stories → original passages with detail, vocabulary, inference and author's-purpose questions | `docs/reading-*.md` |
| ☄️ Word Comet | Vocabulary | naming, colors, categories → opposites, synonyms, prefixes → roots, idioms, figurative language, transition words | `docs/vocabulary.md` |
| 🛰️ Spelling Station | Spelling | letters and first sounds → CVC, digraphs, CVCe → vowel teams → suffix rules, homophones → -tion, roots, schwa | `docs/spelling.md` |
| 🔭 Discovery Planet | Science | living things, senses, weather → NGSS topics per grade, with misconception-based wrong answers | `docs/science.md` |

- A **mission** is 5 questions (Pre-K/K), 8 (grades 1–2) or 10 (grades 3–5).
- A wrong answer gives a **hint and a second try**, then shows the answer with an explanation. There are no timers, lives or streak penalties.
- Each correct answer earns a ⭐. Every 10 stars unlocks a space **sticker**. After 3 missions Cosmo suggests a stretch break.
- Questions are **read aloud** automatically for Pre-K to grade 2 (🔊 replays them at any grade) using the device's built-in voice.
- Every question carries a skill ID such as `MATH.G3.MULTIPLY_FACTS` (see `docs/standards-frameworks-overview.md`).

## How it gets harder or easier (`app/js/adaptive.js`)

Each player has a rating per destination, from 1.0 to 5.99. Its whole number is the level (1–5) inside the chosen grade.

| Event | Change |
|---|---|
| Right on the first try | +0.2 |
| Right after a hint | +0.05 |
| Missed twice | −0.6 |
| Review question (one level below, about 20% of questions) | counts only if missed (−0.3) |

The rating settles where a child gets about 75% right on the first try, and about 80–85% right overall with second tries and review questions. That is close to the 85% target in `docs/learning-science-and-game-design.md`. Leveling up shows a "Rocket boost!" At level 5 with 85% or more right over the last 20 answers, the Grown-ups area suggests trying the next grade. At level 1 with under 50% right, it suggests the grade below. A grown-up makes the change.

## Privacy and safety by design

- **Kids' area** (everything in `app/` except `app/account/`): no network calls, analytics, ads, third-party scripts, fonts, outside links or sign-in code. Tests fail if any of these appear. It works fully offline.
- **The one exception is the grown-ups account page** (`app/account/`). It may reach only the Supabase project (`https://theaohgwehultqzpbvmg.supabase.co`), using the project URL and the **publishable** key. A secret key is never used (ADR 0004); tests fail if one appears. supabase-js is vendored and pinned, and its checksum is tested (`app/account/vendor/README.md`). The service worker never caches the account page.
- Players are a nickname, a grade and robot codes, stored only in the browser (localStorage). Grown-ups delete them on the account page.
- Settings, reports and the account page sit behind the **grown-ups gate**.
- Content-Security-Policy is set per path in `netlify.toml`, with no CSP on `/*`, so policies never overlap. The kids' page has `connect-src 'self'` (also as a meta tag in `index.html`). `/account/*` adds only the Supabase origin. Check the headers on a deploy preview (ADR 0005).
- Netlify's logs record the IP address of every device that loads the app; the privacy notice says so.
- The database setup is a script the owner runs by hand: `supabase/sql/001_profiles.sql` (see `supabase/README.md`).
- Before launch, the review gates in `CLAUDE.md` still apply: privacy counsel plus security, child development for rewards, and subject → psychometrics → bias review for the question banks.

## Files

| Path | What it is |
|---|---|
| `app/index.html`, `app/css/styles.css` | Page shell and styles (mobile first, large tap targets, reduced-motion support) |
| `app/js/main.js` | Kid mode: first-launch screen, players, robot builder, star map, missions, sticker book, grown-ups area, privacy |
| `app/js/robot.js` | Robot avatar styles, colors and SVG drawing |
| `app/js/gate.js` | Grown-ups gate with lockout |
| `app/js/setup.js` | The device's set-up flag (account id and date only) |
| `app/js/adaptive.js` | Difficulty engine |
| `app/js/store.js` | On-device storage |
| `app/account/` | Grown-ups account page: `index.html`, `account.js`, `config.js` (URL and publishable key), `vendor/` (pinned supabase-js) |
| `app/js/content/*.js` | Question generators and banks for the five destinations |
| `app/sw.js`, `app/manifest.webmanifest`, `app/icons/` | Offline support, install details and icons |
| `tests/` | Unit tests: every destination × grade × level, the engine, storage, the offline file list, privacy rules |
| `scripts/` | `serve.mjs` (local server), `smoke.mjs` (browser test of a full play-through), `make-icons.mjs` |

## Run it locally

```bash
npm test
```

```bash
npm start
```

Then open http://localhost:8080. `npm run smoke` runs the Phase 2 flow in a headless phone browser (it needs Playwright): the first-launch gate, the account page loading (Supabase calls are blocked), a simulated sign-in, building a robot, three missions, the grown-ups area, an offline reload, and a sign-out during a mission.

## Deploy on Netlify (one-time setup)

1. Sign in at netlify.com and choose **Add new site → Import an existing project → GitHub**.
2. Pick the `LearningGame` repository and the `main` branch.
3. Netlify reads `netlify.toml`, so leave the build settings as they are (publish directory `app`, build command `npm test`).
4. Click **Deploy**. Every push to `main` then redeploys, and a failing test stops a broken deploy.
5. Optional: set a custom domain under **Domain management**. HTTPS is automatic, and a PWA needs it.

To install on a phone, open the site and then:
- **Android (Chrome):** tap **Install app**, or use the menu → **Add to Home screen**.
- **iPhone/iPad (Safari):** tap Share → **Add to Home Screen**.

After any change to files in `app/`, bump `VERSION` in `app/sw.js` so installed copies pick up the update.
