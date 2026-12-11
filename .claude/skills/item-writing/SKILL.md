---
name: item-writing
description: "Write game questions (items) with clear prompts, correct answers, misconception-based distractors, hints and full metadata. Use when drafting or reviewing any question for the game."
user-invocable: false
---

# Question writing

**Skill SK-03.** Write clear questions with right answers, wrong-answer options tied to common mistakes, and step-by-step hints for each question type.

**Used by:** `ai-content-speech-engineer`, `assessment-psychometrics-specialist`, `childrens-content-writer`, `classroom-teacher-advisor`, `early-childhood-specialist`, `early-literacy-specialist`, `english-learner-specialist`, `math-education-specialist`, `reading-language-arts-specialist`, `science-education-specialist`, `social-studies-specialist`

**Sources in this project** (in `docs/`): standards-frameworks-overview.md (metadata), subject files

## Key knowledge
- Item types: multiple_choice, drag_drop, tap_select, number_entry, audio_choice, sort, match, sequence.
- Required metadata (see docs/standards-frameworks-overview.md §3): id, skill_id, standard_refs, grade, difficulty 1–5, item_type, requires_reading, audio_prompt, prerequisites, distractors with misconception, hint_steps.
- Pre-K–K: `requires_reading: false`, audio prompt, picture answers, 2–3 choices. Grades 1–2: narration on. Grades 3–5: text OK, read-aloud available.
- Each wrong option maps to one real misconception; no trick questions; no 'all of the above'.
- Avoid language load beyond the grade unless the item tests language.

## Procedure
1. State the skill ID and what evidence of mastery looks like.
2. Write the prompt in kid language (read it aloud: is it clear?).
3. Write the correct answer and 2–3 distractors, each tagged with a misconception from the subject doc.
4. Write a 2–3 step hint ladder: nudge → strategy → worked example.
5. Set difficulty (1 intro, 3 on grade, 5 stretch) and fill the metadata block.
6. Self-check: one correct answer, culturally neutral context, no copyrighted text.

## Output
Items as YAML blocks using the metadata schema, followed by a one-line rationale per distractor.
