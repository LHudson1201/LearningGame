# How to Talk to Your Experts

A quick guide to using the LearningGame expert team in Claude Code. The team is 41 experts plus an **orchestrator** and a **meta-agent**, all defined in `.claude/agents/`. See `CLAUDE.md` and `docs/expert-roster.md` for who's who.

There are three ways to ask:

| You want… | Use |
|---|---|
| One combined answer from several experts | **The orchestrator** (`/ask-experts …` or "Use the orchestrator to…") |
| An answer from one specific expert | **Name the agent** or **@-mention** it |
| The whole team for a whole session | `claude --agent orchestrator` |

---

## 1. Example prompts that bring in several experts through the orchestrator

Type any of these into Claude Code. Each one spans several areas, so the orchestrator picks experts, runs the ones that don't depend on each other in parallel, adds the required review gates (child content, data, rewards and monetization, Pre-K–K), settles disagreements and returns **one** answer.

The "Likely experts" lists are what the routing guide in `.claude/skills/team-orchestration/SKILL.md` points to. The orchestrator makes the final choice.

### Example 1 — Define the MVP
```
/ask-experts What should the first version (MVP) of LearningGame include? We want to launch for grades K–2 on tablets in about 6 months with a small team. Recommend which subjects, how many skills and questions, which game mechanics, and what we must have in place for privacy before launch. Give me a prioritized list and the biggest risks.
```
**Likely experts:** product-manager, curriculum-standards-architect, early-childhood-specialist, game-designer, solutions-architect, privacy-compliance-counsel, project-manager, child-development-psychologist (review gate)

### Example 2 — Design one feature from start to finish
```
/ask-experts Design a "Fraction Pizza Shop" game for grade 3 that teaches unit fractions and comparing fractions. I want the learning goals and standards, 6 sample questions with wrong answers tied to common mistakes, the game loop and rewards, how it adapts when a child struggles, and what a parent sees in the progress report.
```
**Likely experts:** math-education-specialist, game-designer, learning-scientist, adaptive-learning-engineer, learning-analytics-analyst, then assessment-psychometrics-specialist and bias-cultural-reviewer as review gates

### Example 3 — Make a decision about money and privacy
```
/ask-experts Should we make money with a family subscription, school licenses, or both? Compare the options on revenue, cost, time to first sale, and what each means for privacy (COPPA, FERPA, school data agreements). We will never show ads to kids. Recommend one path for year one.
```
**Likely experts:** edtech-business-strategist, finance-monetization-analyst, school-partnerships-lead, marketing-strategist, privacy-compliance-counsel, child-development-psychologist (review gate for monetization)

### Example 4 — Add read-aloud practice (a later-phase feature)
```
/ask-experts We want kids in grades 1–3 to read a short passage out loud and get a reading-speed score. Is this feasible and safe? Cover how to measure words correct per minute, how accurate speech recognition is with children's voices, parent consent and voice-data rules, accessibility for kids with dyslexia, and whether this belongs in version 1 or later.
```
**Likely experts:** early-literacy-specialist, ai-content-speech-engineer, privacy-compliance-counsel, security-engineer, special-education-specialist, product-manager

**Tips for good orchestrator prompts**
- Name the **grade(s)** and **subject(s)**.
- Say what **output** you want: a decision, a plan, sample content, a comparison or a list.
- Give **constraints**: timeline, budget, platform, team size.
- Ask for the **risks** or **trade-offs** if you want them called out.
- If you want a file, say so: "…and save it to `docs/mvp-plan.md`."

---

## 2. How to ask one specific expert

Use this when you know exactly who should answer. It's faster and cheaper than the orchestrator.

**Name the agent in plain language:**
```
Have the math-education-specialist write 5 grade-2 questions on adding within 100 with regrouping, with wrong answers tied to common mistakes.
```
```
Ask the privacy-compliance-counsel what parent consent we need before a child can create a profile.
```
```
Use the bias-cultural-reviewer to review docs/sample-passage.md.
```
```
Have the supabase-auth-engineer review docs/decisions/0002-roles-and-super-admin.md and run the RLS denial tests on a local Supabase.
```

**Or @-mention the agent.** Type `@` and pick it from the list, or type it out:
```
@agent-game-designer Give me three ideas for a reward system for grades 3–5 that doesn't use streaks or loot boxes.
```

**Or run a whole session as that expert:**
```bash
claude --agent early-literacy-specialist
```

Agent names are listed in `CLAUDE.md`, in the team directory in `.claude/skills/team-orchestration/SKILL.md`, and in `.claude/agents/`.

A single expert stays in its own area. If your question touches another area, it will name the expert who should look at it. Bring that expert in yourself, or switch to the orchestrator.

---

## 3. How to ask the whole team

**The `/ask-experts` command** (best for most questions):
```
/ask-experts [your question]
```
It runs the orchestrator, waits for it to finish and returns one combined answer.

**Ask in plain language:**
```
Use the orchestrator to review our plan for the placement quiz and tell me what to change.
```

**Run a whole session as the orchestrator.** Every message you send goes to the team:
```bash
claude --agent orchestrator
```

The combined answer always ends with an **"Experts consulted"** list, so you can see who contributed and follow up with any of them directly.

---

## 4. Changing the team

Ask the meta-agent:
```
Use the meta-agent to add a Music & Arts Education Specialist and give it the skills it needs.
```
```
Use the meta-agent to improve the game-designer so it always includes an age band and a playtest question in its designs.
```
It updates the agent and skill files, keeps `docs/expert-roster.md`, the orchestrator's directory and `CLAUDE.md` in sync, and runs the validator.

---

## 5. Teaching an expert something new

Each agent reads its own **knowledge folder** before every answer: `knowledge/<agent-name>/`. Add a file there to give that one expert project-specific knowledge, for example:
- `knowledge/privacy-compliance-counsel/2027-01-10-consent-flow-draft.md`
- `knowledge/math-education-specialist/district-pacing-guide.md`
- `knowledge/orchestrator/decisions.md`, a running list of decisions you've made, so combined answers respect them

Each folder's `README.md` says what belongs there. Research that everyone needs goes in `docs/`. Never put children's or parents' personal data, passwords or keys in these folders.

---

## Good to know
- **Names:** each expert has a first name and personality (Atlas the orchestrator, Theo for math, Catherine for privacy…) and signs answers with it. You still call them by agent name. The full list is in `docs/agent-brains.md`.
- **Cost and time:** orchestrator questions run several agents, so they take longer and use more of your plan than asking one expert. Ask one expert when one expert will do.
- **Experts advise; you decide.** Legal and financial answers are guidance, not professional advice.
- **Answers are grounded in `docs/`.** Experts cite the research files and say when something needs checking against current sources.
