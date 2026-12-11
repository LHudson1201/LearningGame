---
name: ai-content-generation
description: "Use AI to draft questions and passages under human review, with standards, reading-level, bias and safety checks. Use when planning or running AI-assisted content creation."
user-invocable: false
---

# AI content generation with safeguards

**Skill SK-37.** Use AI to draft questions under human review, check outputs against standards and for bias, and filter for safety.

**Used by:** `ai-content-speech-engineer`, `bias-cultural-reviewer`, `childrens-content-writer`, `content-operations-manager`

**Sources in this project** (in `docs/`): standards-frameworks-overview.md §3, subject files

## Key knowledge
- AI drafts are never published without subject-expert review.
- Automated checks: skill ID and standard present, metadata complete, reading level in band, bias screen, safety filter, no copied text.
- Keep a record of AI assistance and the human reviewers.
- Never send child personal data to AI services.

## Procedure
1. Define the generation spec (skill, grade, item type, count).
2. Generate drafts with the metadata schema.
3. Run automated checks; discard failures.
4. Route passing drafts into the content pipeline for human review.

## Output
Drafts plus a check report, ready for the content pipeline.
