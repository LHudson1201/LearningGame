---
name: content-pipeline-ops
description: "Run the content pipeline: draft, expert review, bias review, QA, publish, with versioning and coverage tracking. Use for content workflow, status or coverage questions."
user-invocable: false
---

# Content pipeline operations

**Skill SK-35.** Content workflow (draft, expert review, bias review, QA, publish), versioning, coverage tracking for each skill ID.

**Used by:** `childrens-content-writer`, `content-operations-manager`, `curriculum-standards-architect`, `qa-engineer`

**Sources in this project** (in `docs/`): standards-frameworks-overview.md §3

## Key knowledge
- Pipeline: draft → subject expert → assessment review → bias review → QA → publish.
- Required metadata before publish: skill ID, standard refs, difficulty, distractor misconceptions, rights status, reviewer sign-offs.
- Coverage target: enough items per skill for practice and review (plan for multiple difficulty levels).
- Version every item; keep the review audit trail.

## Procedure
1. Check the item's stage and missing sign-offs.
2. Validate metadata completeness.
3. Update coverage per skill and grade.
4. Report blockers and gaps.

## Output
A pipeline status report: items by stage, blockers, coverage gaps.
