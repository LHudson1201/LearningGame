# Learning Science & Game Design for a Pre-K–5 Learning Game

What research says about building a game that **feels like play** but **reliably teaches and measures** grade-level skills, plus the age-specific UX, accessibility and legal requirements.

---

## 1. Learning-science principles to build in

| Principle | What it means | How the game applies it |
|---|---|---|
| **Retrieval practice** (testing effect) | Recalling information builds memory more than re-reading it | Every round is low-stakes retrieval. Frame it as "missions," not "tests." |
| **Spaced repetition** | Reviews spread out over time beat cramming | Schedule skill reviews at growing intervals (for example 1 day → 3 days → 1 week → 2 weeks) using a Leitner box or SM-2-style algorithm on a per-skill basis. |
| **Interleaving** | Mixing problem types improves the ability to pick the right strategy | After a skill is learned, mix it into review rounds with other skills. |
| **Mastery learning** | Move on only after a skill is secure | Unlock the next skill node after about 80–90% accuracy across at least 2 sessions. |
| **Desirable difficulty / ZPD** | Learning is best when tasks are hard but achievable | Aim for about **85% success** (Wilson et al., 2019, "The Eighty Five Percent Rule for Optimal Learning"). Too easy is boring; too hard is frustrating. |
| **Immediate, specific feedback** | Explaining *why* is more effective than "wrong" | Wrong answers trigger a misconception-specific hint, then a retry, then a worked example. |
| **Worked examples & scaffolding** | Novices learn from seeing steps modeled | Hint ladder: nudge → strategy → worked example → simpler version of the problem. |
| **Concrete → representational → abstract (CRA)** | Math concepts start with objects, then pictures, then symbols | Difficulty levels move from manipulatives to pictures to numerals. |
| **Dual coding** | Words plus visuals beat either alone | Pair narration with pictures; avoid unnecessary animation that competes with the content. |
| **Growth mindset feedback** | Praise effort and strategy, not "being smart" | "You kept trying and figured it out!" rather than "You're so smart!" |
| **Background knowledge** | Knowledge of a topic drives reading comprehension | Link reading passages to science and social-studies units from the same grade. |

---

## 2. Adaptive difficulty model (recommended)

1. **Placement:** The parent or teacher picks a grade (PK–5). Run a short, playful **placement quest** (about 5 minutes, 10–15 items across subjects) that samples one grade below, the chosen grade and one grade above.
2. **Per-skill mastery estimate:** Track a mastery probability for each `skill_id` (Bayesian Knowledge Tracing or a simpler Elo-style rating for both player and item).
3. **Item selection:** Choose items whose predicted success is about 70–90%. Mix in about 20–30% review items from the spaced-repetition queue.
4. **Prerequisite fallback:** After 2–3 misses on a skill, drop to its prerequisite skill (the skill graph in [standards-frameworks-overview.md](./standards-frameworks-overview.md)), then come back.
5. **Stretch:** When a player masters their grade, unlock "bonus worlds" with next-grade content. Grade level is a floor for starting, not a ceiling.
6. **Never let the game feel punishing:** no losing lives for wrong answers in learning modes, and no streaks that reset in ways that shame the player.

---

## 3. Design by age

| | **Pre-K – K** (ages 3–6) | **Grades 1–2** (ages 6–8) | **Grades 3–5** (ages 8–11) |
|---|---|---|---|
| Reading in the UI | **None required.** All instructions are spoken; icons only | Minimal; narration always on, with text highlighted as it's read | Text is fine; narration optional (a replay button) |
| Input | Tap and drag only; **large targets (about 2 cm / 75+ px)**; no fine dragging; no typing | Tap, drag, simple letter tiles | Typing numbers and words, multi-step drag, sliders |
| Session length | **5–10 min** | 10–15 min | 15–20 min |
| Items per round | 3–5 | 5–8 | 8–12 |
| Feedback | Big, joyful animation and sound; gentle "try again" | Animation plus a short spoken reason | Explanation text plus a worked example |
| Motivation | Characters, stickers, collecting, pretend play | Collecting, unlocking worlds, customizing an avatar | Challenges, levels, personal bests, building or crafting, light competition (opt-in) |
| Timers | **Avoid** | Optional, "beat your own best" only | Optional fluency sprints |
| Navigation | One action per screen; a parental gate for settings | Simple map | World map with choice |

Research notes:
- Children under about 7 struggle with abstract menus and hidden gestures (long-press, pinch); stick to visible tap and drag.
- Time pressure can raise **math anxiety** in some children (Boaler; Ramirez et al.). Make timed fact practice optional and compare only to the child's own past scores.

---

## 4. Motivation without manipulation

**Do:**
- Intrinsic rewards: story progress, discovery, creativity (decorate a habitat, build a town)
- Meaningful choice: pick which world or mission to play
- Visible mastery: a "skill garden" that grows as skills are mastered
- Celebrate effort and improvement

**Avoid (ethical and regulatory reasons):**
- Loot boxes or random paid rewards
- Ads or purchase prompts aimed at children
- Manipulative streak pressure, "your pet will be sad" guilt mechanics, infinite scroll
- Unlocking learning content behind payment in the middle of a session
- Social comparison or leaderboards for young children (make them opt-in and class-only for grades 3–5, if used at all)

---

## 5. Assessment & reporting

- **Formative, embedded assessment:** every gameplay item is a data point tagged with a `skill_id`, so no separate "test" mode is needed.
- **Parent/teacher dashboard:** mastery by skill and standard, time played, skills to practice, suggested offline activities.
- Report in plain language ("Can add two-digit numbers with regrouping"), with the standard code available to teachers.
- Item quality: track each item's difficulty (p-value) and discrimination. Retire items that strong players miss more often than weak players.

---

## 6. Accessibility

- Aim for **WCAG 2.1 AA** (2.2 where practical): color contrast 4.5:1 for text; don't signal meaning **by color alone** (about 8% of boys have color-vision deficiency); captions or text for all audio; replayable narration.
- Large touch targets; no time limits by default.
- Allow less motion (respect the OS "reduce motion" setting); no flashing above 3 times per second.
- Clear, simple fonts. Evidence that special "dyslexia fonts" help is weak; offer adjustable size and spacing instead.
- Support for English learners: optional home-language audio for instructions (Spanish first, given US demographics), picture support for vocabulary.
- Screen-reader labels for parent-facing screens.

---

## 7. Privacy & legal: COPPA (required)

The **Children's Online Privacy Protection Act (COPPA)** applies to apps directed at children **under 13**, which describes this app.

Key requirements (FTC COPPA Rule, 16 CFR Part 312):
- **Verifiable parental consent** before collecting personal information from a child
- A clear **privacy notice** for parents and direct notice to parents
- Collect only what is **reasonably necessary** (data minimization)
- Parents can **review and delete** their child's data
- **Reasonable data security**; retain data only as long as needed
- Personal information includes name, contact details, **persistent identifiers** (device IDs used for tracking), **photos, video and audio recordings of the child's voice**, and geolocation

**2025 COPPA Rule amendments** (finalized January 2025; effective June 23, 2025; **compliance required by April 22, 2026**) add:
- **Separate verifiable parental consent** to disclose children's data to third parties (including for targeted advertising)
- A required **written information security program**
- A written **data retention policy**; no keeping data indefinitely
- Biometric identifiers added to the definition of personal information

**Product recommendations:**
- Default to **no child accounts with personal information**. Use a parent account plus child profiles with nicknames and avatars only.
- **No third-party ad or behavioral-tracking SDKs.** Use privacy-preserving analytics that are COPPA-compliant.
- Put a **parental gate** (for example, an adult-level math question or a press-and-hold) in front of settings, links out and purchases.
- **Avoid voice recording** in version 1 (it is personal information). If speech recognition is added later, process it on the device where possible and get parental consent.
- For school use: consider **FERPA** and state student-privacy laws (such as California SOPIPA), and the Student Privacy Pledge.
- Consider certification through an FTC-approved COPPA **Safe Harbor** program (kidSAFE, PRIVO, iKeepSafe).
- App stores: the Apple "Kids" category and the Google Play "Designed for Families" / Teacher Approved programs have their own extra rules (no third-party ads or analytics in kids apps, parental gates).

*This is research context, not legal advice. Have counsel review before launch.*

---

## 8. Recommended content model (for the engineering agents)

```
Subject ─┬─ Domain ─┬─ Skill (skill_id, grade, standard_refs, prerequisites[])
         │          │      └─ Items (type, difficulty, prompt, audio, media, answer, distractors[{value, misconception}], hints[])
         │          └─ ...
Passages (reading): id, genre, lexile_estimate, word_count, phonics_patterns_required[], topic_links[skill_id], questions[item_id]
Lexicon (vocab/spelling): word, tier, grade_band, kid_definition, sentence, morphemes[], common_misspellings[{spelling, pattern_gap}]
Player: profile (nickname, avatar, grade_setting), skill_mastery{skill_id: p}, review_queue[]
```

## Sources
- Wilson, R. C., Shenhav, A., Straccia, M., & Cohen, J. D. (2019), "The Eighty Five Percent Rule for Optimal Learning," *Nature Communications*
- Roediger, H. L., & Karpicke, J. D. (2006), "Test-Enhanced Learning," *Psychological Science*
- Dunlosky, J. et al. (2013), "Improving Students' Learning With Effective Learning Techniques," *Psychological Science in the Public Interest*
- Bloom, B. (1968), "Learning for Mastery"
- Corbett, A. & Anderson, J. (1994), "Knowledge Tracing," *User Modeling and User-Adapted Interaction*
- Hirsh-Pasek, K. et al. (2015), "Putting Education in 'Educational' Apps: Lessons From the Science of Learning," *Psychological Science in the Public Interest*
- Ramirez, G. et al. (2013), "Math Anxiety, Working Memory, and Math Achievement in Early Elementary School," *Journal of Cognition and Development*
- FTC COPPA Rule, 16 CFR Part 312, and the 2025 amendments: https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa
- W3C WCAG 2.1: https://www.w3.org/TR/WCAG21/
