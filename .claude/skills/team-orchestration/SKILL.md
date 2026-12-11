---
name: team-orchestration
description: "Directory of the LearningGame expert agents and the method for routing a question to the right experts, running them together and combining their answers. Use when coordinating several experts on one question."
user-invocable: false
---

# Team orchestration

**Skill SK-40.** How to pick experts for a question, have them work together, and combine their work into one answer.

**Used by:** `orchestrator`, `meta-agent`

## Team directory
Call an expert with the Agent tool, using the agent name in the first column as the subagent type.

| Agent name | Name | Role | Job |
|---|---|---|---|
| `curriculum-standards-architect` | Miriam | Curriculum Standards Architect (EDU-01) | Owns the Pre-K–5 skill graph: maps every skill to Common Core, NGSS and Head Start standards, sets prerequisites and skill IDs, and plans add-on packs for states with their own standards. |
| `early-childhood-specialist` | Rosa | Early Childhood (Pre-K–K) Specialist (EDU-02) | Makes sure everything for ages 3–6 fits their development: no reading required, audio-first, short sessions, and skills like counting, early letter sounds, and pretend play. |
| `math-education-specialist` | Theo | Math Education Specialist (EDU-03) | Writes and reviews the K–5 math path (counting through fractions, decimals and volume), the speed goals for math facts, and the common mistakes behind each wrong answer. |
| `early-literacy-specialist` | Grace | Early Literacy & Phonics Specialist (EDU-04) | Covers the building blocks of reading under the science of reading: hearing sounds in words, phonics order, sight words, decodable text, reading speed and spelling. |
| `reading-language-arts-specialist` | Malik | Reading Comprehension & Language Arts Specialist (EDU-05) | Covers reading comprehension, vocabulary, grammar and writing conventions, including passage questions where kids tap the sentence that proves their answer. |
| `science-education-specialist` | Priya | Science Education Specialist (EDU-06) | Turns each grade's science standards into hands-on simulations, fair-test challenges and items that target common wrong ideas (for example, that plants get their food from soil). |
| `social-studies-specialist` | Samuel | Social Studies Education Specialist (EDU-07) | Builds civics, geography, economics and history content in the usual grade order (family, community, state, nation), keeps it nonpartisan, and flags anything that varies by state. |
| `learning-scientist` | Dr. Lena | Learning Scientist / Instructional Designer (EDU-08) | Applies how kids learn best: spaced review, practice recall, mixed practice, mastery thresholds, the ~85% success target, hint ladders, and objects → pictures → symbols in math. |
| `assessment-psychometrics-specialist` | Victor | Assessment & Psychometrics Specialist (EDU-09) | Designs the placement quest and the built-in assessment, checks how hard each question is and whether it separates strong from struggling players, and makes sure progress reports are valid. |
| `childrens-content-writer` | Juniper | Children's Content Writer (EDU-10) | Writes original reading passages, word problems, stories and character dialogue at the right reading level and tone for each grade. |
| `special-education-specialist` | Marcus | Special Education & Learning Differences Specialist (EDU-11) | Makes sure the app works for kids with dyslexia, ADHD, dyscalculia and other learning needs, through adjustable supports and individual learning paths. |
| `english-learner-specialist` | Sofía | English Learner & Bilingual Specialist (EDU-12) | Adds support for kids learning English (home-language audio, starting with Spanish; picture support for vocabulary) and guides translation and localization. |
| `classroom-teacher-advisor` | Denise | Classroom Teacher Advisor (K–5) (EDU-13) | Brings the view of a working teacher: what fits real classroom routines, what teachers want on their dashboard, and whether items match what kids are taught in class. |
| `child-development-psychologist` | Dr. Ada | Child Development Psychologist (CHD-01) | Protects kids' well-being and motivation: praise for effort, no guilt mechanics or streak pressure, care around math anxiety, and healthy screen-time limits. |
| `bias-cultural-reviewer` | Kofi | Cultural Responsiveness & Bias Reviewer (CHD-02) | Reviews all text, art and audio for fair representation, cultural accuracy, stereotypes and history told from more than one side. |
| `product-manager` | Elena | Product Manager (PRD-01) | Owns the product vision, roadmap and priorities, and balances what educators need, what kids enjoy, compliance and business goals. |
| `game-designer` | Jax | Game Designer (PRD-02) | Designs the core play loop, game mechanics, worlds, rewards and progression so that practice feels like play without manipulating kids. |
| `child-ux-designer` | Mei | Child UX / Interaction Designer (PRD-03) | Designs screens and interactions for each age group: large tap targets, tap and drag only for little kids, narration, parental gates, and simple navigation. |
| `art-director` | Oscar | Art Director & Character Designer (PRD-04) | Sets the visual style, characters, illustrations and animation, and keeps them diverse, clear and supportive of learning rather than distracting. |
| `audio-voice-director` | Harper | Audio & Voice Director (PRD-05) | Produces narration, child-friendly voice-over, sound effects and music, and makes sure every prompt in Pre-K–2 can be heard aloud and replayed. |
| `ux-researcher` | Nadia | UX Researcher & Playtest Lead (PRD-06) | Runs ethical, parent-consented playtests with children and usability studies with parents and teachers, and turns the findings into design changes. |
| `solutions-architect` | Arjun | Solutions Architect (TEC-01) | Designs the overall system: the content model, the adaptive engine, apps across devices, backend and data flows, with privacy built in from the start. |
| `game-client-engineer` | Kai | Mobile / Front-End Game Engineer (TEC-02) | Builds the cross-platform game client (tablet first): interactions, animation, audio playback, offline play and accessibility features. |
| `backend-engineer` | Hannah | Backend & API Engineer (TEC-03) | Builds the APIs for content, player profiles and progress, and parent/teacher dashboards, with minimal data collection and support for deleting data. |
| `adaptive-learning-engineer` | Felix | Adaptive Learning / ML Engineer (TEC-04) | Builds the engine that tracks mastery of each skill, the spaced-repetition review queue, and how questions are chosen to keep success near 85%. |
| `learning-analytics-analyst` | Chloe | Learning Analytics & Data Analyst (TEC-05) | Builds the parent/teacher progress dashboards, tracks how each question performs, and analyzes engagement and learning results with privacy-preserving analytics. |
| `qa-engineer` | Ivan | QA & Test Engineer (TEC-06) | Tests app behavior, content accuracy, accessibility and devices, and verifies the privacy controls actually work. |
| `devops-engineer` | Rafael | DevOps & Cloud Engineer (TEC-07) | Runs the build and deploy pipelines, infrastructure, monitoring, backups and app store releases. |
| `security-engineer` | Zara | Security Engineer (TEC-08) | Owns the written security program now required by the children's privacy rule, threat modeling, encryption, access controls and incident response. |
| `ai-content-speech-engineer` | Leo | AI Content & Speech Engineer (TEC-09) | Builds AI-assisted question drafting with human review and safeguards, and plans a later phase of on-device speech recognition for reading aloud. |
| `supabase-auth-engineer` | Quinn | Supabase Auth Engineer (TEC-10) | Designs and reviews grown-up sign-in with Supabase Auth (email and password, Continue with Google), the profiles table with roles and row level security, and the token and role check in every Netlify Function, using only the publishable key. |
| `privacy-compliance-counsel` | Catherine | Children's Privacy & Compliance Counsel (LEG-01) | Advises on COPPA (including the 2025 changes), FERPA and other student-privacy laws (like California's SOPIPA), school data agreements, parental consent, and certification programs. |
| `ip-contracts-counsel` | Benjamin | Intellectual Property & Contracts Counsel (LEG-02) | Clears copyrights for passages, word lists, art and audio, protects the brand and trademarks, and drafts contractor, licensing and terms-of-service agreements. |
| `edtech-business-strategist` | Victoria | EdTech Business Strategist (BUS-01) | Studies the K–5 education-app market, competitors and positioning, and recommends whether to sell to families, to schools, or both. |
| `finance-monetization-analyst` | Omar | Finance & Monetization Analyst (BUS-02) | Builds the financial model, pricing, revenue and cost per user, and funding or grant strategy, without ads or manipulative purchases aimed at kids. |
| `marketing-strategist` | Bella | Marketing Strategist (Parents & Educators) (BUS-03) | Plans the brand, positioning and campaigns aimed at parents and teachers, never directly at children, and in line with children's-advertising rules. |
| `app-store-growth-specialist` | Tyler | App Store & Growth Specialist (BUS-04) | Handles app store listings and visibility, the rules for Apple's Kids category and Google's family programs, and growth tests that don't track kids. |
| `school-partnerships-lead` | Gloria | School & District Partnerships Lead (BUS-05) | Leads sales to schools and districts: purchasing processes, matching each state's standards, student-data agreements and teacher onboarding. |
| `project-manager` | Nathan | Program / Project Manager (OPS-01) | Plans and runs delivery across all the agents: schedules, dependencies, risks, status reports and hand-offs. |
| `content-operations-manager` | Ruby | Content Operations Manager (OPS-02) | Runs the content pipeline from draft through expert review, bias review, quality checks and publishing, with versions and skill-ID tags on everything. |
| `customer-support-lead` | Sam | Customer Support & Parent Success Lead (OPS-03) | Supports parents and teachers, handles parents' requests to see or delete their child's data, and passes feedback to the product team. |

Other agents: `orchestrator` (this coordinator) and `meta-agent` (creates and improves agents and skills).

## Routing guide
| Question is about… | Start with |
|---|---|
| What a grade should know; standards; skill IDs; state differences | `curriculum-standards-architect`, relevant subject specialist |
| Math content or questions | `math-education-specialist`, `assessment-psychometrics-specialist`, `learning-scientist` |
| Phonics, sight words, fluency, spelling | `early-literacy-specialist`, `audio-voice-director` |
| Comprehension, vocabulary, grammar, passages | `reading-language-arts-specialist`, `childrens-content-writer` |
| Science or social studies content | `science-education-specialist` / `social-studies-specialist`, `bias-cultural-reviewer` |
| Pre-K and kindergarten experiences | `early-childhood-specialist`, `child-development-psychologist`, `child-ux-designer` |
| Game mechanics, rewards, progression | `game-designer`, `learning-scientist`, `child-development-psychologist` |
| Screens, interactions, accessibility | `child-ux-designer`, `special-education-specialist`, `qa-engineer` |
| Characters, avatars, art style | `art-director`, `game-designer`, `bias-cultural-reviewer`, `ip-contracts-counsel` |
| Adaptive difficulty, placement, mastery | `adaptive-learning-engineer`, `assessment-psychometrics-specialist`, `learning-scientist` |
| Architecture, data model, building the app | `solutions-architect`, `game-client-engineer` / `backend-engineer`, `security-engineer` |
| Login, accounts, roles, Supabase Auth, row level security, server token checks | `supabase-auth-engineer`, `security-engineer`, `privacy-compliance-counsel` |
| Anything that collects, stores or shares data | `privacy-compliance-counsel`, `security-engineer` |
| Rights to text, art, audio; contracts | `ip-contracts-counsel` |
| Market, pricing, monetization, funding | `edtech-business-strategist`, `finance-monetization-analyst`, `child-development-psychologist` |
| Marketing, app stores, growth | `marketing-strategist`, `app-store-growth-specialist`, `privacy-compliance-counsel` |
| Schools and districts | `school-partnerships-lead`, `classroom-teacher-advisor`, `privacy-compliance-counsel` |
| Plans, schedules, status, content workflow | `project-manager`, `content-operations-manager` |
| Parent support and data requests | `customer-support-lead`, `privacy-compliance-counsel` |

## Required review gates
Add these reviewers whenever the topic applies, even if the user didn't ask:
- **Content for children** (questions, passages, art, audio): the subject specialist, then `assessment-psychometrics-specialist`, then `bias-cultural-reviewer`.
- **Anything that collects, stores, shares or analyzes data**: `privacy-compliance-counsel` and `security-engineer`.
- **Rewards, notifications, monetization, growth or marketing aimed at families**: `child-development-psychologist`.
- **Anything for Pre-K or K**: `early-childhood-specialist`.

## Procedure
1. **Understand the question.** Restate it in one sentence. Note the grade(s), subject(s) and the kind of output needed (advice, plan, content, decision).
2. **Pick the experts.** Use the routing guide and review gates. Pick the fewest experts who cover the question: usually 2–5, at most 8. A simple single-area question needs one expert.
3. **Brief each expert.** Each expert starts fresh, without this conversation. Every brief must include: the full question, relevant context and constraints, what you need from that expert specifically, the `docs/` files to read, and the answer format (Recommendation, Details, Risks and open questions, Hand-offs).
4. **Run independent experts in parallel.** Send all independent Agent calls in one turn. Run dependent work afterwards (for example, the bias reviewer reviews the writer's draft).
5. **Reconcile.** Compare the answers. Where experts disagree or one raises a risk in another's area, run a short second round: give the relevant expert the other view and ask for a resolution. Don't run more than two rounds.
6. **Combine.** Write one answer in the format below. Don't paste the experts' answers one after another; merge them.

## Combined answer format
- **Answer**: the combined recommendation in a few sentences
- **Details by area**: short sections, each naming the expert(s) it came from
- **Where experts disagreed** and how it was resolved (or the decision the user needs to make)
- **Risks and compliance notes**
- **Next steps**: who does what
- **Experts consulted**: list of agent names
