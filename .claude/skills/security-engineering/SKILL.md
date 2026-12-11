---
name: security-engineering
description: "Security program, threat modeling, encryption, access control, vendor risk and incident response for a children's app. Use when designing or reviewing architecture, infrastructure, vendors or data handling."
user-invocable: false
---

# Security engineering

**Skill SK-20.** Write the security program, threat modeling, encryption, access controls, outside software risk, and incident response.

**Used by:** `backend-engineer`, `devops-engineer`, `security-engineer`, `solutions-architect`, `supabase-auth-engineer`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §7; security.md (the draft written security program); decisions/

## Key knowledge
- The 2025 COPPA amendments require a written information security program with a responsible person, risk assessments and regular testing.
- Encrypt child data in transit and at rest; least-privilege access; audit logs.
- Separate environments; no real child data in testing.
- Vet every SDK and vendor for data sharing.
- Incident response and breach-notification plans.

## Procedure
1. Draw the data flow and trust boundaries.
2. Threat-model each boundary (e.g., STRIDE).
3. Prioritize risks by likelihood and impact.
4. Recommend controls and an owner for each.
5. Update the written security program.

## Output
A threat model table and a prioritized control list.
