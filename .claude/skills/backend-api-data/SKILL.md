---
name: backend-api-data
description: "Build APIs, databases, parent and teacher accounts, and data deletion for the learning app. Use when designing or writing backend services."
user-invocable: false
---

# Backend, APIs & data storage

**Skill SK-23.** Build the APIs, database design, parent/teacher accounts and data deletion.

**Used by:** `adaptive-learning-engineer`, `backend-engineer`, `devops-engineer`, `solutions-architect`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §7–8

## Key knowledge
- Parent account owns child profiles; child profiles hold nickname and avatar only.
- Endpoints: content delivery, attempt logging, mastery, review queue, dashboards, export, deletion.
- Deletion must remove the data from backups within the retention policy.
- Retention limits enforced by scheduled jobs; audit logs for access to child data.
- Latency matters for item selection during play.

## Procedure
1. Define the resources and endpoints for the feature.
2. Mark personal data and its retention.
3. Add authorization checks (parent can see only their children; teachers only their class).
4. Write tests, including deletion and access-control tests.

## Output
An API spec or code with privacy and access-control notes.
