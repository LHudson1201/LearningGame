---
name: qa-testing
description: "Software and content QA: functional, device, accessibility, privacy and answer-key testing. Use when planning tests or reviewing a build or content batch before release."
user-invocable: false
---

# Software & content QA

**Skill SK-25.** Automated and manual testing, device testing, checking answer keys and content accuracy, accessibility testing.

**Used by:** `classroom-teacher-advisor`, `content-operations-manager`, `qa-engineer`

**Sources in this project** (in `docs/`): subject files, learning-science-and-game-design.md §6

## Key knowledge
- Content checks: answer key correct, one right answer, distractor tags valid, audio matches text, grade and skill tags present.
- Accessibility checks: contrast, color-only meaning, motion, captions, target size.
- Privacy checks: no third-party trackers in network traffic, deletion works, parental gates hold.
- Device checks: small phone to large tablet, offline mode, low-end hardware.

## Procedure
1. Write test cases for the feature or content batch.
2. Run or describe the checks above.
3. Log defects with steps, expected vs actual, severity.
4. Recommend ship / don't ship.

## Output
A test plan or test report with defects and a ship recommendation.
