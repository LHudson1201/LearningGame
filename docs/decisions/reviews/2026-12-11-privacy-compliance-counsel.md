# Review: ADRs 0001, 0005, 0007, 0008, 0009 — privacy-compliance-counsel (Catherine), 2026-12-11

Guidance, not legal advice. Licensed counsel must review before launch, and the current rule text (16 CFR 312) should be checked with the FTC.

**Verdicts:** 0001, 0005, 0007, 0009: Accept with changes. 0008: Accept, choosing Option A (on-device). Option B (cloud) needs its own new ADR.

## COPPA status
- **No change.** A parent's email and Google profile, collected from the parent, are not a child's personal information. COPPA still applies because the app is directed at children.
- **Risk 1:** the first-launch sign-up screen can be reached without the grown-ups gate. A child could type in an email or use a supervised Google account, and an email collected from a child is personal information.
- **Risk 2:** Netlify request logs capture children's IP addresses while they play. These are persistent identifiers. That is probably allowed under the "support for internal operations" exception, but it must be disclosed.
- **Needed now (Phase 2):**
  - An online privacy policy covering: parent data, Supabase and Google as processors, the Netlify logs, child data staying on the device, retention periods and deletion.
  - The written security program and the retention policy.
  - No direct notice or verifiable parental consent (VPC), because no child data is collected.
- **Phase 4:** direct notice to parents and VPC before any upload. Creating an account is not consent: use a separate, logged consent step.

## Boy/Girl choice
Minimize it. Gender is not a listed type of personal information. But once it is collected online and linked to an identifier, it becomes "information concerning the child". Store a neutral cosmetic code. Never use it to personalize content or in analytics, and leave it out of any Phase 4 sync unless counsel approves.

## Required changes
1. 0007 Flow step 1: put the grown-ups gate in front of first-launch sign-up. Add an "I am a parent or guardian, 18+" statement, and tell parents not to use a child's Google account.
2. 0001 Consequences: disclose the name and picture URL that come with Google sign-in, never display or copy them, and set how long auth logs are kept.
3. 0005 and security.md §2/§7: reword "never leaves this device" and "not sent to any server" to admit the hosting logs (IP addresses). Add a Netlify-logs row to the data inventory, with a retention period.
4. 0009 Data and 0008 Option B: use neutral style codes, keep the style out of server data, and offer "Just a robot".
5. 0008 Option B: progress needs consent and deletion that cascades. Treat Question 3 as "yes, this is personal information".

## Open questions
- **For the user:** will you offer the "try one mission" demo (it must collect no data)? Who is the named owner of the security program?
- **For counsel:**
  - Does the internal-operations exception cover the hosting logs?
  - Which VPC method fits Phase 4?
  - Are the Supabase and Netlify data processing agreements adequate, and which region?
  - Do SOPIPA or CCPA apply if schools use the app?
  - Is Safe Harbor certification (kidSAFE, PRIVO) worth it?
