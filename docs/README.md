# LearningGame — Research Docs (Pre-K through Grade 5)

This folder holds the academic research for a game app that feels like play but tests and builds grade-level knowledge. The app can be set to any grade from **Pre-K through 5th grade**. These documents give the agent team the source context for content, difficulty and game design.

## How to use these docs

- **Content and question-writing agents:** start with the subject file for your area. Each one has a grade-by-grade skill list, sample questions, common mistakes children make, and ideas for game mechanics.
- **Curriculum and difficulty agents:** read [Standards & Frameworks Overview](./standards-frameworks-overview.md) first. It names the source standards and defines the **skill ID scheme** that every question should be tagged with.
- **Game design, UX and safety agents:** read [Learning Science & Game Design](./learning-science-and-game-design.md). It covers adaptive difficulty, feedback, design by age, accessibility and children's-privacy law (COPPA).

## Index

| # | Topic | File | What it covers |
|---|-------|------|----------------|
| 0 | Standards & frameworks | [standards-frameworks-overview.md](./standards-frameworks-overview.md) | Which standards to align to (Common Core, NGSS, Head Start ELOF, C3), differences between states, grade-band map, skill ID scheme |
| 1 | Math | [math.md](./math.md) | Counting, operations, place value, fractions, measurement, geometry, data; fluency targets by grade |
| 2 | Science | [science.md](./science.md) | Physical, life and earth/space science and engineering, by grade (NGSS) |
| 3 | Reading: foundational skills | [reading-foundational-skills.md](./reading-foundational-skills.md) | Phonological awareness, phonics, sight words, fluency norms (WCPM) |
| 4 | Reading comprehension | [reading-comprehension.md](./reading-comprehension.md) | Literature and informational text skills, text levels (Lexile / guided reading) |
| 5 | Vocabulary | [vocabulary.md](./vocabulary.md) | Word tiers, context clues, morphology, word relationships, figurative language |
| 6 | Spelling | [spelling.md](./spelling.md) | Developmental spelling stages, spelling patterns by grade, sight-word lists |
| 7 | Grammar & writing conventions | [grammar-and-writing.md](./grammar-and-writing.md) | Parts of speech, sentences, capitalization, punctuation, writing types |
| 8 | Social studies | [social-studies.md](./social-studies.md) | Civics, geography, economics, history (C3 Framework and the usual "expanding horizons" sequence) |
| 9 | Learning science & game design | [learning-science-and-game-design.md](./learning-science-and-game-design.md) | Spaced practice, mastery, adaptive difficulty, feedback, design by age, accessibility, COPPA |
| 10 | Expert roster (agent team) | [expert-roster.md](./expert-roster.md) | 40 expert roles with one-line job descriptions, 39 skills, and which agents share each skill; Part 4 explains how the team is built in `.claude/` (see also `CLAUDE.md`) |
| 11 | How to talk to your experts | [how-to-talk-to-your-experts.md](./how-to-talk-to-your-experts.md) | Example prompts for the orchestrator, asking one expert, asking the whole team, changing the team |
| 12 | Agent brains & personalities | [agent-brains.md](./agent-brains.md) | Each agent's model (opus, sonnet or haiku) and why, its name, voice and working style; knowledge folders |
| 13 | The app (PWA) | [app.md](./app.md) | Cosmo's Star Academy: the five space destinations, how difficulty adapts, privacy by design, file map, running locally and deploying on Netlify |

## Key takeaways for the team

1. **Align to Common Core (ELA and math) and NGSS (science) as the national baseline.** About 40+ states use these standards or close adaptations. Add state packs (Texas TEKS, Florida B.E.S.T., Virginia SOL) later as overlays.
2. **Pre-K has no Common Core.** Use the **Head Start Early Learning Outcomes Framework (ELOF)** for ages 3–5.
3. **Grade level is a starting point, not a cage.** Children within one grade vary by several grade levels. The app should start at the chosen grade, then **adapt per skill** (see the 85% success-rate guidance in the game-design doc).
4. **Pre-K–1 players cannot be expected to read instructions.** Every prompt needs audio narration, picture choices and large touch targets.
5. **Tag every question with a skill ID, a grade, a difficulty and a misconception** (for wrong answers). This lets the game give hints, pick what to review and report progress to parents and teachers.
6. **Children's privacy is a legal requirement.** The app targets children under 13, so COPPA applies, including the 2025 rule amendments with a compliance date of April 22, 2026.

## Sources (main)

- Common Core State Standards — Math & ELA: https://www.thecorestandards.org/
- Next Generation Science Standards: https://www.nextgenscience.org/
- Head Start Early Learning Outcomes Framework (ELOF), Ages Birth to Five: https://headstart.gov/school-readiness/article/head-start-early-learning-outcomes-framework
- Hasbrouck & Tindal (2017), *An Update to Compiled ORF Norms*, Technical Report 1702, University of Oregon: https://www.readingrockets.org/topics/fluency/articles/fluency-norms-chart-2017-update
- NCSS C3 Framework for Social Studies State Standards: https://www.socialstudies.org/standards/c3
- National Reading Panel (2000), *Teaching Children to Read*
- Bear, Invernizzi, Templeton & Johnston, *Words Their Way* (developmental spelling)
- Beck, McKeown & Kucan, *Bringing Words to Life* (vocabulary tiers)
- FTC Children's Online Privacy Protection Rule (16 CFR Part 312)

*Research compiled December 2026. Standards change: check against the official source before publishing content.*
