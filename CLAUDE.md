# LearningGame — project guide for Claude

LearningGame is a game-like learning app for children in **Pre-K through grade 5**. It feels like play but tests and builds grade-level skills in math, science, reading, vocabulary, spelling, grammar and social studies. Parents or teachers choose the grade, and the app adapts to each child.

The project holds research (`docs/`), an AI expert team (`.claude/`) that advises the consultant who runs the project, and the first version of the app: **Cosmo's Star Academy**, a space-themed, installable web app (PWA) in `app/`, deployed on Netlify. See `docs/app.md`.

## Where things are

| Path | What it holds |
|---|---|
| `docs/README.md` | Index of the research; start here |
| `docs/*.md` | Research by topic: standards, math, science, reading, vocabulary, spelling, grammar, social studies, learning science and game design (including COPPA) |
| `docs/expert-roster.md` | The expert roles, their skills and which agents share each skill |
| `.claude/agents/` | 43 subagents: 41 experts, the `orchestrator` and the `meta-agent` |
| `.claude/skills/` | 44 skills: 43 knowledge skills that agents preload, plus the `/ask-experts` command |
| `knowledge/<agent-name>/` | Each agent's own knowledge folder; the agent reads it before every answer. Its `README.md` says what belongs there |
| `docs/agent-brains.md` | Each agent's model (opus, sonnet or haiku) and why, plus its name, voice and working style |
| `docs/build-plan.md` | Phases: what's built, what's planned (grown-up sign-in, child profiles, robot avatars, super_admin tools) and open questions |
| `docs/decisions/` | Decision records (ADRs): Supabase Auth, roles, token checks, keys, kids' area separation, sign-in gate, child profile storage, avatars, original robot design |
| `docs/security.md` | Draft written information security program: data inventory, threat model, controls, retention, testing, incident response |
| `app/` | The PWA: `index.html`, `css/`, `js/` (kid mode, robot avatars, grown-ups gate, adaptive engine, on-device storage), `js/content/` (question generators and banks per subject), `account/` (grown-ups sign-in page), `sw.js`, `manifest.webmanifest`, `icons/` |
| `supabase/` | Owner-run SQL scripts for the Supabase project |
| `tests/`, `scripts/` | Unit tests (`npm test`), local server (`npm start`), browser smoke test (`npm run smoke`), icon renderer |
| `netlify.toml` | Netlify config: publishes `app/`, runs the tests, sets security headers |
| `docs/app.md` | How the app works, how difficulty adapts, and how to deploy it |

## The expert team

- **41 experts** in 7 groups: Education & Curriculum (13), Child Development & Content Integrity (2), Product & Design (6), Technology (10), Legal & Compliance (2), Business, Finance & Marketing (5), Operations (3). See `docs/expert-roster.md` for each role's job.
- **`orchestrator`** takes any question, picks the experts, runs them (in parallel where it can), settles disagreements, and returns one combined answer.
- **`meta-agent`** creates new agents and skills, improves existing ones, and keeps the team consistent.
- Each expert **preloads its skills** through the `skills:` list in its frontmatter, so it starts with that knowledge. Each skill's `Used by:` line lists the agents that load it.
- Each agent has a **brain** (model): opus for deep strategy, legal and finance judgment and the orchestrator (7 agents); sonnet for most specialist work (34); haiku for fast lookups and checklists (2). See `docs/agent-brains.md`.
- Each agent has a **personality**: a first name (the orchestrator is Atlas, the math specialist is Theo), a voice and a working style. Personality changes tone only, never facts or safety rules. You still call agents by their agent name.
- Each agent **reads its knowledge folder** (`knowledge/<agent-name>/`) before every answer. To teach an expert something project-specific (a decision, a contract, a standards document), drop the file in its folder. Never put children's or parents' personal data, passwords or keys there.
- Experts **advise**. Advisors (legal, business, child development and similar) can only read and research. Authors can also write files, and engineers can also run commands. Only the orchestrator can call other agents.

## How to use it

- **Ask the whole team:** `/ask-experts What should our MVP include for grades K–2?`
- **Or name the orchestrator:** "Use the orchestrator to plan our approach to parent consent."
- **Run a whole session as the orchestrator:** `claude --agent orchestrator`
- **Ask one expert directly:** "Have the math-education-specialist write 5 grade-3 fraction questions" or `@agent-math-education-specialist …`
- **More examples:** see `docs/how-to-talk-to-your-experts.md`.
- **Change the team:** "Use the meta-agent to add a Music Education Specialist" or "…to improve the game-designer's instructions."

## Required review gates

The orchestrator adds these automatically, and anyone working directly should do the same:
- **Content for children:** subject specialist → `assessment-psychometrics-specialist` → `bias-cultural-reviewer` (+ `early-childhood-specialist` for Pre-K–K).
- **Anything that collects, stores or shares data:** `privacy-compliance-counsel` + `security-engineer`.
- **Rewards, notifications, monetization, growth:** `child-development-psychologist`.

## Rules for all work in this project

- Ground answers in `docs/` and cite the file. Say when something goes beyond the research or needs checking against current sources.
- Children's safety, privacy (COPPA, including the 2025 amendments) and learning come before engagement and revenue. No ads to kids, no loot boxes, no guilt mechanics.
- Legal and financial output is guidance, not professional advice; people make the final decisions.
- Use only original or verified public-domain content; don't recreate existing games or copy copyrighted text. This includes characters: the robot mascot and avatars are an original Cosmo design, not a copy of any game character (`docs/decisions/0010-original-robot-design-not-astro-bot.md`).
- Tag learning content with skill IDs (`SUBJECT.GRADE.DOMAIN.SKILL`, defined in `docs/standards-frameworks-overview.md`).

## Working on the app

- Plain HTML, CSS and ES modules; no build step and no runtime dependencies. Keep it that way unless the team agrees otherwise.
- **Kids' area** (everything in `app/` except `app/account/`): never add analytics, ads, third-party scripts, fonts, outside links, network calls or sign-in code. `tests/app.test.js` enforces this.
- **Named exception:** the grown-ups account page `app/account/` may reach only the Supabase project, with the project URL and the **publishable** key. Never use a Supabase secret key or service_role anywhere. Keep supabase-js vendored and pinned (`app/account/vendor/README.md`). The service worker never caches `/account/`. Future `/admin/` tools go on a separate origin (ADR 0005 review).
- **Built (Phase 2):** the sign-in gate, on-device child profiles and the kid-built robot avatar (`docs/app.md`). **Planned:** super_admin tools (Phase 3, `docs/build-plan.md`).
- New questions go in `app/js/content/`, tagged with skill IDs. They go through the content review gate above before release.
- After changing files in `app/`, run `npm test`, bump `VERSION` in `app/sw.js`, and list any new file in its `FILES` (a test checks this).

## Changing agents or skills

Use the `meta-agent`, or follow `.claude/skills/agent-skill-authoring/SKILL.md` yourself. After any change, run:

```bash
python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
```

Keep the team between 10 and 50 agents, and keep `docs/expert-roster.md`, `docs/agent-brains.md`, the `knowledge/` folders, the orchestrator's team directory (`.claude/skills/team-orchestration/SKILL.md`) and this file in sync.

## Git

Research and team files are pushed to `main` on GitHub (`LHudson1201/LearningGame`).
