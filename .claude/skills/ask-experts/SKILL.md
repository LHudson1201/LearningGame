---
name: ask-experts
description: Ask the LearningGame expert team a question. The orchestrator picks the right experts, has them work together, and returns one combined answer.
argument-hint: "[question]"
disable-model-invocation: true
context: fork
agent: orchestrator
background: false
---

Answer this question for the consultant using the LearningGame expert team:

$ARGUMENTS

Follow your `team-orchestration` skill: pick the experts, brief them, run independent ones in parallel, add the required review gates, reconcile disagreements, and return one combined answer in the combined answer format.
