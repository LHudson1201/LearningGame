---
name: child-privacy-compliance
description: "COPPA (including the 2025 amendments), FERPA and state student-privacy laws for a children's app. Use whenever a feature collects, stores, shares or analyzes data, and before any launch, vendor or marketing decision."
user-invocable: false
---

# Child privacy compliance

**Skill SK-18.** COPPA (including the 2025 changes and the April 22, 2026 deadline), parental consent, collecting as little data as possible, data retention, FERPA and other student-privacy laws, certification programs.

**Used by:** `ai-content-speech-engineer`, `app-store-growth-specialist`, `backend-engineer`, `child-ux-designer`, `customer-support-lead`, `devops-engineer`, `learning-analytics-analyst`, `marketing-strategist`, `privacy-compliance-counsel`, `product-manager`, `school-partnerships-lead`, `security-engineer`, `solutions-architect`, `supabase-auth-engineer`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §7; security.md; decisions/ (ADRs 0001, 0007, 0008 on grown-up accounts, the sign-in gate and child profile storage)

## Key knowledge
- COPPA applies to apps for children under 13: verifiable parental consent, clear notices, data minimization, parent review and deletion, reasonable security, limited retention.
- Personal information includes names, contact info, persistent identifiers, photos, video, voice recordings, geolocation and (since 2025) biometric identifiers.
- 2025 amendments (finalized January 2025, effective June 23, 2025, compliance by April 22, 2026): separate consent for disclosure to third parties, a written information security program, and a written data retention policy.
- School use: FERPA, state laws such as California SOPIPA, data privacy agreements, the Student Privacy Pledge.
- Product defaults: parent account plus nickname-only child profiles; no third-party ad or tracking SDKs; parental gates; avoid voice recording in v1; consider a Safe Harbor program (kidSAFE, PRIVO, iKeepSafe).
- Project decisions (proposed): grown-ups only have accounts; children never log in; child profiles stay on the device unless counsel approves cloud storage (`docs/decisions/0008`).
- This is research context, not legal advice.

## Procedure
1. List the data the feature touches, who receives it and why.
2. Classify each item: personal information or not; necessary or not.
3. Check consent, notice, retention, security and third-party sharing requirements.
4. Recommend the most privacy-protective design that meets the goal.
5. Flag items that need counsel review; remind the user to verify current rule text.

## Output
A data inventory table and a compliance checklist with recommendations and open legal questions.
