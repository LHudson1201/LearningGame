---
name: psychometrics
description: "Evaluate item quality and assessment validity: difficulty (p-value), discrimination, placement accuracy, report validity. Use when reviewing item statistics, the placement quest or progress-report claims."
user-invocable: false
---

# Question statistics & assessment validity

**Skill SK-08.** Measure how hard each question is, whether strong players do better on it than struggling ones, and whether the placement quiz and progress reports are trustworthy.

**Used by:** `adaptive-learning-engineer`, `assessment-psychometrics-specialist`, `learning-analytics-analyst`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §5

## Key knowledge
- p-value = share of players answering correctly; very high or very low values give little information.
- Discrimination: strong players should get an item right more often than weak players; negative discrimination means a flawed item.
- Construct validity: the item must measure the target skill, not reading load, tricky wording or speed.
- Reports should state mastery in plain language and link to the standard.

## Procedure
1. Gather the item data (attempts, correctness, player mastery levels).
2. Compute or estimate difficulty and discrimination; flag outliers.
3. Inspect flagged items for ambiguity, a wrong key or a distractor that's arguably correct.
4. Recommend: keep, revise or retire.
5. For reports, check that each claim is supported by enough evidence (number of items, recency).

## Output
An item review table and validity notes with recommendations.
