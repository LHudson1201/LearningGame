---
name: standards-alignment
description: "Map LearningGame content to Common Core, NGSS and Head Start ELOF codes and tag it with skill IDs (SUBJECT.GRADE.DOMAIN.SKILL). Use when creating, reviewing or auditing any question, passage or skill node, or when asked which standard something covers."
user-invocable: false
---

# Standards alignment & skill tagging

**Skill SK-01.** Look up Common Core, NGSS and Head Start standard codes; assign skill IDs, grades and prerequisites; map to state standards.

**Used by:** `assessment-psychometrics-specialist`, `childrens-content-writer`, `classroom-teacher-advisor`, `content-operations-manager`, `curriculum-standards-architect`, `early-childhood-specialist`, `early-literacy-specialist`, `math-education-specialist`, `reading-language-arts-specialist`, `school-partnerships-lead`, `science-education-specialist`, `social-studies-specialist`

**Sources in this project** (in `docs/`): standards-frameworks-overview.md

## Key knowledge
- Baseline: CCSS-M and CCSS ELA for K–5, NGSS for science, Head Start ELOF for Pre-K, NCSS C3 for social studies.
- Skill ID format: `SUBJECT.GRADE.DOMAIN.SKILL`. Subjects: MATH, SCI, RF, RC, VOC, SPL, GRM, SS. Grades: PK, K, G1–G5. Example: `MATH.G2.NBT.ADD_WITHIN_100`.
- Standard refs use official codes, e.g. `CCSS.MATH.CONTENT.2.NBT.B.5`, `RL.3.2`, `4-ESS2-1`.
- Texas (TEKS), Florida (B.E.S.T.), Virginia (SOL) and others differ: store them as overlays (`skill_id → state_code`), never as separate content.
- Every skill lists its prerequisites so the adaptive engine can fall back.

## Procedure
1. Identify subject, grade and domain from the content.
2. Find the closest standard in the matching `docs/` subject file; quote its code.
3. Assign or reuse a skill ID; check the ID isn't already used for a different skill.
4. List prerequisites (usually the same domain one grade lower).
5. Flag anything that has no clear standard, spans grades, or differs in key states.
6. Remind the user to verify codes against the official standards site before publishing.

## Output
A table: content item → skill ID → standard code(s) → prerequisites → notes/state flags.
