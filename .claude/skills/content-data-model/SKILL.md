---
name: content-data-model
description: "The system architecture and content data model for skills, items, passages, lexicon and player data. Use when designing schemas, APIs, the content pipeline or anything that stores learning content."
user-invocable: false
---

# System architecture & content data model

**Skill SK-21.** Design the structure for subjects, skills, questions, passages, the word list and player data.

**Used by:** `adaptive-learning-engineer`, `backend-engineer`, `content-operations-manager`, `game-client-engineer`, `solutions-architect`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §8, standards-frameworks-overview.md §3

## Key knowledge
- Model (docs/learning-science-and-game-design.md §8): Subject → Domain → Skill (skill_id, grade, standard_refs, prerequisites) → Items (type, difficulty, prompt, audio, media, answer, distractors with misconception, hints).
- Passages: id, genre, lexile_estimate, word_count, phonics_patterns_required, topic_links, questions.
- Lexicon: word, tier, grade_band, kid_definition, sentence, morphemes, common_misspellings with pattern_gap.
- Player: nickname, avatar, grade_setting, skill_mastery, review_queue: no real names or contact data.
- State overlays as a separate mapping table.

## Procedure
1. Start from the model above; add only what the feature needs.
2. Define IDs, required fields and relationships.
3. Mark personal data fields and their retention.
4. Version content so changes don't break player history.

## Output
A schema (tables or JSON) with notes on privacy and versioning.
