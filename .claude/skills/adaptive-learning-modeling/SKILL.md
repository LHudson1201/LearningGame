---
name: adaptive-learning-modeling
description: "Design per-skill mastery estimation, spaced-repetition review and item selection for adaptive difficulty. Use when designing or reviewing the adaptive engine, placement or difficulty logic."
user-invocable: false
---

# Adaptive learning modeling

**Skill SK-07.** Estimate each kid's mastery of each skill, schedule review, pick questions at the right difficulty, and step back to an easier prerequisite skill when needed.

**Used by:** `adaptive-learning-engineer`, `assessment-psychometrics-specialist`, `backend-engineer`, `learning-scientist`, `solutions-architect`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §2

## Key knowledge
- Placement quest: ~5 minutes, 10–15 items sampling one grade below, the chosen grade and one above.
- Mastery model: Bayesian Knowledge Tracing per skill, or Elo ratings for player and item.
- Item selection: predicted success 70–90%; 20–30% of items from the review queue.
- Prerequisite fallback after 2–3 misses; return to the target skill after the prerequisite is secure.
- Stretch: after grade mastery, unlock next-grade 'bonus worlds'.
- No lives lost or shaming streak resets in learning modes.

## Procedure
1. Define the inputs (attempts, correctness, hints used, time) and the outputs (mastery per skill).
2. Choose and justify the model; write its update rule in plain language.
3. Define the item-selection policy and review scheduling.
4. Define cold start (placement) and how item difficulty is calibrated from data.
5. Name the metrics that show the engine is working (success rate near 85%, mastery gains).

## Output
A design note: model, update rule, selection policy, scheduling, cold start, metrics, risks.
