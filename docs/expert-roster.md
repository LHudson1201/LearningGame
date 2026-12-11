# Expert Roster — Advisory Agents for the LearningGame Project

This file lists the experts a consultant would want around them to plan, build, launch and run a Pre-K–5 learning game. Each role is meant to become an **agent**. Roles and skills come from the research in this folder (see [README.md](./README.md)).

**How to read this file**
1. **Part 1 — Roster:** every expert role, with an ID and a one-line job description.
2. **Part 2 — Skills:** every skill the agents need, which docs it draws on, and **which agents share it**.
3. **Part 3 — Agent → skills index:** the same mapping turned around, so each agent's skill list is ready to copy.

**Totals:** 41 agents in 7 groups; 41 expert skills (SK-01 to SK-39, SK-42, SK-43). Two more skills (SK-40, SK-41) belong to the coordinators (Part 4).

> **You (the consultant) are the orchestrator.** The agents advise you and hand work to each other; decisions come back to you. Some groups should always review each other: education ↔ child development (is it age-appropriate?), product ↔ legal (privacy by design), and technology ↔ legal (security and data retention).

---

## Part 1 — Expert roster

### Education & Curriculum

| ID | Role | One-line job description |
|---|---|---|
| EDU-01 | **Curriculum Standards Architect** | Owns the Pre-K–5 skill graph: maps every skill to Common Core, NGSS and Head Start standards, sets prerequisites and skill IDs, and plans add-on packs for states with their own standards. |
| EDU-02 | **Early Childhood (Pre-K–K) Specialist** | Makes sure everything for ages 3–6 fits their development: no reading required, audio-first, short sessions, and skills like counting, early letter sounds, and pretend play. |
| EDU-03 | **Math Education Specialist** | Writes and reviews the K–5 math path (counting through fractions, decimals and volume), the speed goals for math facts, and the common mistakes behind each wrong answer. |
| EDU-04 | **Early Literacy & Phonics Specialist** | Covers the building blocks of reading under the science of reading: hearing sounds in words, phonics order, sight words, decodable text, reading speed and spelling. |
| EDU-05 | **Reading Comprehension & Language Arts Specialist** | Covers reading comprehension, vocabulary, grammar and writing conventions, including passage questions where kids tap the sentence that proves their answer. |
| EDU-06 | **Science Education Specialist** | Turns each grade's science standards into hands-on simulations, fair-test challenges and items that target common wrong ideas (for example, that plants get their food from soil). |
| EDU-07 | **Social Studies Education Specialist** | Builds civics, geography, economics and history content in the usual grade order (family, community, state, nation), keeps it nonpartisan, and flags anything that varies by state. |
| EDU-08 | **Learning Scientist / Instructional Designer** | Applies how kids learn best: spaced review, practice recall, mixed practice, mastery thresholds, the ~85% success target, hint ladders, and objects → pictures → symbols in math. |
| EDU-09 | **Assessment & Psychometrics Specialist** | Designs the placement quest and the built-in assessment, checks how hard each question is and whether it separates strong from struggling players, and makes sure progress reports are valid. |
| EDU-10 | **Children's Content Writer** | Writes original reading passages, word problems, stories and character dialogue at the right reading level and tone for each grade. |
| EDU-11 | **Special Education & Learning Differences Specialist** | Makes sure the app works for kids with dyslexia, ADHD, dyscalculia and other learning needs, through adjustable supports and individual learning paths. |
| EDU-12 | **English Learner & Bilingual Specialist** | Adds support for kids learning English (home-language audio, starting with Spanish; picture support for vocabulary) and guides translation and localization. |
| EDU-13 | **Classroom Teacher Advisor (K–5)** | Brings the view of a working teacher: what fits real classroom routines, what teachers want on their dashboard, and whether items match what kids are taught in class. |

### Child Development & Content Integrity

| ID | Role | One-line job description |
|---|---|---|
| CHD-01 | **Child Development Psychologist** | Protects kids' well-being and motivation: praise for effort, no guilt mechanics or streak pressure, care around math anxiety, and healthy screen-time limits. |
| CHD-02 | **Cultural Responsiveness & Bias Reviewer** | Reviews all text, art and audio for fair representation, cultural accuracy, stereotypes and history told from more than one side. |

### Product & Design

| ID | Role | One-line job description |
|---|---|---|
| PRD-01 | **Product Manager** | Owns the product vision, roadmap and priorities, and balances what educators need, what kids enjoy, compliance and business goals. |
| PRD-02 | **Game Designer** | Designs the core play loop, game mechanics, worlds, rewards and progression so that practice feels like play without manipulating kids. |
| PRD-03 | **Child UX / Interaction Designer** | Designs screens and interactions for each age group: large tap targets, tap and drag only for little kids, narration, parental gates, and simple navigation. |
| PRD-04 | **Art Director & Character Designer** | Sets the visual style, characters, illustrations and animation, and keeps them diverse, clear and supportive of learning rather than distracting. |
| PRD-05 | **Audio & Voice Director** | Produces narration, child-friendly voice-over, sound effects and music, and makes sure every prompt in Pre-K–2 can be heard aloud and replayed. |
| PRD-06 | **UX Researcher & Playtest Lead** | Runs ethical, parent-consented playtests with children and usability studies with parents and teachers, and turns the findings into design changes. |

### Technology

| ID | Role | One-line job description |
|---|---|---|
| TEC-01 | **Solutions Architect** | Designs the overall system: the content model, the adaptive engine, apps across devices, backend and data flows, with privacy built in from the start. |
| TEC-02 | **Mobile / Front-End Game Engineer** | Builds the cross-platform game client (tablet first): interactions, animation, audio playback, offline play and accessibility features. |
| TEC-03 | **Backend & API Engineer** | Builds the APIs for content, player profiles and progress, and parent/teacher dashboards, with minimal data collection and support for deleting data. |
| TEC-04 | **Adaptive Learning / ML Engineer** | Builds the engine that tracks mastery of each skill, the spaced-repetition review queue, and how questions are chosen to keep success near 85%. |
| TEC-05 | **Learning Analytics & Data Analyst** | Builds the parent/teacher progress dashboards, tracks how each question performs, and analyzes engagement and learning results with privacy-preserving analytics. |
| TEC-06 | **QA & Test Engineer** | Tests app behavior, content accuracy, accessibility and devices, and verifies the privacy controls actually work. |
| TEC-07 | **DevOps & Cloud Engineer** | Runs the build and deploy pipelines, infrastructure, monitoring, backups and app store releases. |
| TEC-08 | **Security Engineer** | Owns the written security program now required by the children's privacy rule, threat modeling, encryption, access controls and incident response. |
| TEC-09 | **AI Content & Speech Engineer** | Builds AI-assisted question drafting with human review and safeguards, and plans a later phase of on-device speech recognition for reading aloud. |
| TEC-10 | **Supabase Auth Engineer** | Designs and reviews grown-up sign-in with Supabase Auth (email and password, Continue with Google), the profiles table with roles and row level security, and the token and role check in every Netlify Function, using only the publishable key. |

### Legal & Compliance

| ID | Role | One-line job description |
|---|---|---|
| LEG-01 | **Children's Privacy & Compliance Counsel** | Advises on COPPA (including the 2025 changes), FERPA and other student-privacy laws (like California's SOPIPA), school data agreements, parental consent, and certification programs. |
| LEG-02 | **Intellectual Property & Contracts Counsel** | Clears copyrights for passages, word lists, art and audio, protects the brand and trademarks, and drafts contractor, licensing and terms-of-service agreements. |

### Business, Finance & Marketing

| ID | Role | One-line job description |
|---|---|---|
| BUS-01 | **EdTech Business Strategist** | Studies the K–5 education-app market, competitors and positioning, and recommends whether to sell to families, to schools, or both. |
| BUS-02 | **Finance & Monetization Analyst** | Builds the financial model, pricing, revenue and cost per user, and funding or grant strategy, without ads or manipulative purchases aimed at kids. |
| BUS-03 | **Marketing Strategist (Parents & Educators)** | Plans the brand, positioning and campaigns aimed at parents and teachers, never directly at children, and in line with children's-advertising rules. |
| BUS-04 | **App Store & Growth Specialist** | Handles app store listings and visibility, the rules for Apple's Kids category and Google's family programs, and growth tests that don't track kids. |
| BUS-05 | **School & District Partnerships Lead** | Leads sales to schools and districts: purchasing processes, matching each state's standards, student-data agreements and teacher onboarding. |

### Operations

| ID | Role | One-line job description |
|---|---|---|
| OPS-01 | **Program / Project Manager** | Plans and runs delivery across all the agents: schedules, dependencies, risks, status reports and hand-offs. |
| OPS-02 | **Content Operations Manager** | Runs the content pipeline from draft through expert review, bias review, quality checks and publishing, with versions and skill-ID tags on everything. |
| OPS-03 | **Customer Support & Parent Success Lead** | Supports parents and teachers, handles parents' requests to see or delete their child's data, and passes feedback to the product team. |

---

## Part 2 — Skills and the agents that share them

| Skill ID | Skill | What it covers | Main source docs | Used by (agents) | # |
|---|---|---|---|---|---|
| SK-01 | **Standards alignment & skill tagging** | Look up Common Core, NGSS and Head Start standard codes; assign skill IDs, grades and prerequisites; map to state standards. | standards-frameworks-overview.md | BUS-05 School & District Partnerships Lead; EDU-01 Curriculum Standards Architect; EDU-02 Early Childhood (Pre-K–K) Specialist; EDU-03 Math Education Specialist; EDU-04 Early Literacy & Phonics Specialist; EDU-05 Reading Comprehension & Language Arts Specialist; EDU-06 Science Education Specialist; EDU-07 Social Studies Education Specialist; EDU-09 Assessment & Psychometrics Specialist; EDU-10 Children's Content Writer; EDU-13 Classroom Teacher Advisor (K–5); OPS-02 Content Operations Manager | 12 |
| SK-02 | **Pre-K–5 grade-level content knowledge** | Know what kids should know at each grade in every subject, using the subject research files. | math.md, science.md, reading-*.md, vocabulary.md, spelling.md, grammar-and-writing.md, social-studies.md | EDU-01 Curriculum Standards Architect; EDU-02 Early Childhood (Pre-K–K) Specialist; EDU-03 Math Education Specialist; EDU-04 Early Literacy & Phonics Specialist; EDU-05 Reading Comprehension & Language Arts Specialist; EDU-06 Science Education Specialist; EDU-07 Social Studies Education Specialist; EDU-08 Learning Scientist / Instructional Designer; EDU-09 Assessment & Psychometrics Specialist; EDU-10 Children's Content Writer; EDU-11 Special Education & Learning Differences Specialist; EDU-12 English Learner & Bilingual Specialist; EDU-13 Classroom Teacher Advisor (K–5); PRD-01 Product Manager; PRD-02 Game Designer; TEC-09 AI Content & Speech Engineer | 16 |
| SK-03 | **Question writing** | Write clear questions with right answers, wrong-answer options tied to common mistakes, and step-by-step hints for each question type. | standards-frameworks-overview.md (metadata), subject files | EDU-02 Early Childhood (Pre-K–K) Specialist; EDU-03 Math Education Specialist; EDU-04 Early Literacy & Phonics Specialist; EDU-05 Reading Comprehension & Language Arts Specialist; EDU-06 Science Education Specialist; EDU-07 Social Studies Education Specialist; EDU-09 Assessment & Psychometrics Specialist; EDU-10 Children's Content Writer; EDU-12 English Learner & Bilingual Specialist; EDU-13 Classroom Teacher Advisor (K–5); TEC-09 AI Content & Speech Engineer | 11 |
| SK-04 | **Diagnosing mistakes & giving feedback** | Work out why a kid gave a wrong answer and write specific, encouraging feedback for each mistake. | math.md, science.md, spelling.md (error analysis), grammar-and-writing.md | EDU-03 Math Education Specialist; EDU-04 Early Literacy & Phonics Specialist; EDU-05 Reading Comprehension & Language Arts Specialist; EDU-06 Science Education Specialist; EDU-08 Learning Scientist / Instructional Designer; EDU-09 Assessment & Psychometrics Specialist; PRD-02 Game Designer; TEC-04 Adaptive Learning / ML Engineer | 8 |
| SK-05 | **Writing reading passages at the right level** | Write original passages at a target reading level (Lexile or guided-reading level), passages that use only phonics patterns already taught for K–1, a balance of genres, and links to science and social-studies topics. | reading-comprehension.md, reading-foundational-skills.md | CHD-02 Cultural Responsiveness & Bias Reviewer; EDU-04 Early Literacy & Phonics Specialist; EDU-05 Reading Comprehension & Language Arts Specialist; EDU-06 Science Education Specialist; EDU-07 Social Studies Education Specialist; EDU-10 Children's Content Writer; EDU-12 English Learner & Bilingual Specialist | 7 |
| SK-06 | **Applying how kids learn best** | Apply spaced review, practice recall, mixed practice, mastery thresholds, the 85% rule, hint ladders and objects → pictures → symbols. | learning-science-and-game-design.md §1 | CHD-01 Child Development Psychologist; EDU-02 Early Childhood (Pre-K–K) Specialist; EDU-03 Math Education Specialist; EDU-08 Learning Scientist / Instructional Designer; EDU-09 Assessment & Psychometrics Specialist; PRD-01 Product Manager; PRD-02 Game Designer; TEC-04 Adaptive Learning / ML Engineer | 8 |
| SK-07 | **Adaptive learning modeling** | Estimate each kid's mastery of each skill, schedule review, pick questions at the right difficulty, and step back to an easier prerequisite skill when needed. | learning-science-and-game-design.md §2 | EDU-08 Learning Scientist / Instructional Designer; EDU-09 Assessment & Psychometrics Specialist; TEC-01 Solutions Architect; TEC-03 Backend & API Engineer; TEC-04 Adaptive Learning / ML Engineer | 5 |
| SK-08 | **Question statistics & assessment validity** | Measure how hard each question is, whether strong players do better on it than struggling ones, and whether the placement quiz and progress reports are trustworthy. | learning-science-and-game-design.md §5 | EDU-09 Assessment & Psychometrics Specialist; TEC-04 Adaptive Learning / ML Engineer; TEC-05 Learning Analytics & Data Analyst | 3 |
| SK-09 | **Designing for each age group** | Apply the guidelines for each age (Pre-K–K, 1–2, 3–5): how much reading, how kids tap and drag, session length, timers, and target size. | learning-science-and-game-design.md §3 | CHD-01 Child Development Psychologist; EDU-02 Early Childhood (Pre-K–K) Specialist; PRD-02 Game Designer; PRD-03 Child UX / Interaction Designer; PRD-04 Art Director & Character Designer; PRD-06 UX Researcher & Playtest Lead; TEC-02 Mobile / Front-End Game Engineer | 7 |
| SK-10 | **Game mechanics & motivation design** | Design play loops, rewards, progression and worlds that build real motivation; each subject file has mechanic ideas to draw on. | learning-science-and-game-design.md §4, subject files (game mechanic ideas) | CHD-01 Child Development Psychologist; EDU-08 Learning Scientist / Instructional Designer; PRD-01 Product Manager; PRD-02 Game Designer; PRD-03 Child UX / Interaction Designer | 5 |
| SK-11 | **Ethical design for kids** | Avoid loot boxes, guilt mechanics, streak pressure, leaderboards for young kids and purchase prompts aimed at kids; praise effort. | learning-science-and-game-design.md §4 | BUS-02 Finance & Monetization Analyst; BUS-03 Marketing Strategist (Parents & Educators); BUS-04 App Store & Growth Specialist; CHD-01 Child Development Psychologist; LEG-01 Children's Privacy & Compliance Counsel; PRD-01 Product Manager; PRD-02 Game Designer | 7 |
| SK-12 | **Accessibility (WCAG 2.1 AA)** | Readable color contrast, never using color alone to show meaning, captions, reduced-motion settings, no time limits by default, adjustable text size and spacing, screen-reader labels. | learning-science-and-game-design.md §6 | EDU-11 Special Education & Learning Differences Specialist; PRD-03 Child UX / Interaction Designer; PRD-04 Art Director & Character Designer; PRD-05 Audio & Voice Director; TEC-02 Mobile / Front-End Game Engineer; TEC-06 QA & Test Engineer | 6 |
| SK-13 | **Support for kids with learning differences** | Adapt content for dyslexia, dyscalculia and attention differences; respect individual learning plans; adjustable supports. | reading-foundational-skills.md, learning-science-and-game-design.md §6 | EDU-04 Early Literacy & Phonics Specialist; EDU-08 Learning Scientist / Instructional Designer; EDU-11 Special Education & Learning Differences Specialist; EDU-13 Classroom Teacher Advisor (K–5) | 4 |
| SK-14 | **Audio narration & voice production** | Write and produce spoken prompts, phoneme-accurate sound recordings, read-along highlighting, and sound design. | reading-foundational-skills.md, learning-science-and-game-design.md §3 | EDU-02 Early Childhood (Pre-K–K) Specialist; EDU-04 Early Literacy & Phonics Specialist; EDU-12 English Learner & Bilingual Specialist; PRD-05 Audio & Voice Director; TEC-02 Mobile / Front-End Game Engineer | 5 |
| SK-15 | **Visual & character design** | Illustration, character design, animation, and visuals that help explain the content. | learning-science-and-game-design.md §1 (pairing words with visuals) | BUS-03 Marketing Strategist (Parents & Educators); PRD-03 Child UX / Interaction Designer; PRD-04 Art Director & Character Designer | 3 |
| SK-16 | **Cultural responsiveness & bias review** | Check for fair representation, stereotypes, history told from more than one side, and nonpartisan civics. | social-studies.md, reading-comprehension.md | BUS-03 Marketing Strategist (Parents & Educators); CHD-02 Cultural Responsiveness & Bias Reviewer; EDU-07 Social Studies Education Specialist; EDU-10 Children's Content Writer; EDU-12 English Learner & Bilingual Specialist; PRD-04 Art Director & Character Designer | 6 |
| SK-17 | **English learner support & localization** | Home-language audio, picture support for vocabulary, translation workflows, and app-wide translation support. | learning-science-and-game-design.md §6, vocabulary.md | BUS-03 Marketing Strategist (Parents & Educators); EDU-10 Children's Content Writer; EDU-12 English Learner & Bilingual Specialist; PRD-05 Audio & Voice Director; TEC-02 Mobile / Front-End Game Engineer | 5 |
| SK-18 | **Child privacy compliance** | COPPA (including the 2025 changes and the April 22, 2026 deadline), parental consent, collecting as little data as possible, data retention, FERPA and other student-privacy laws, certification programs. | learning-science-and-game-design.md §7, security.md, decisions/ | BUS-03 Marketing Strategist (Parents & Educators); BUS-04 App Store & Growth Specialist; BUS-05 School & District Partnerships Lead; LEG-01 Children's Privacy & Compliance Counsel; OPS-03 Customer Support & Parent Success Lead; PRD-01 Product Manager; PRD-03 Child UX / Interaction Designer; TEC-01 Solutions Architect; TEC-03 Backend & API Engineer; TEC-05 Learning Analytics & Data Analyst; TEC-07 DevOps & Cloud Engineer; TEC-08 Security Engineer; TEC-09 AI Content & Speech Engineer; TEC-10 Supabase Auth Engineer | 14 |
| SK-19 | **Copyright & licensing review** | Check public-domain status (Aesop, folktales, the Dolch word list), license art, audio, fonts and software, and protect trademarks. | reading-comprehension.md (passage notes), spelling.md (word lists) | EDU-10 Children's Content Writer; LEG-02 Intellectual Property & Contracts Counsel; OPS-02 Content Operations Manager; PRD-04 Art Director & Character Designer; PRD-05 Audio & Voice Director | 5 |
| SK-20 | **Security engineering** | Write the security program, threat modeling, encryption, access controls, outside software risk, and incident response. | learning-science-and-game-design.md §7, security.md | TEC-01 Solutions Architect; TEC-03 Backend & API Engineer; TEC-07 DevOps & Cloud Engineer; TEC-08 Security Engineer; TEC-10 Supabase Auth Engineer | 5 |
| SK-21 | **System architecture & content data model** | Design the structure for subjects, skills, questions, passages, the word list and player data. | learning-science-and-game-design.md §8, standards-frameworks-overview.md §3 | OPS-02 Content Operations Manager; TEC-01 Solutions Architect; TEC-02 Mobile / Front-End Game Engineer; TEC-03 Backend & API Engineer; TEC-04 Adaptive Learning / ML Engineer | 5 |
| SK-22 | **Cross-platform game client development** | Build the tablet and phone game: touch and drag input, animation, audio, offline mode, performance. | learning-science-and-game-design.md §3 | TEC-01 Solutions Architect; TEC-02 Mobile / Front-End Game Engineer; TEC-06 QA & Test Engineer | 3 |
| SK-23 | **Backend, APIs & data storage** | Build the APIs, database design, parent/teacher accounts and data deletion. | learning-science-and-game-design.md §7–8 | TEC-01 Solutions Architect; TEC-03 Backend & API Engineer; TEC-04 Adaptive Learning / ML Engineer; TEC-07 DevOps & Cloud Engineer | 4 |
| SK-24 | **Cloud infrastructure & DevOps** | Automated builds and deploys, infrastructure, monitoring, backups, store release pipelines. | — | TEC-01 Solutions Architect; TEC-07 DevOps & Cloud Engineer; TEC-08 Security Engineer | 3 |
| SK-25 | **Software & content QA** | Automated and manual testing, device testing, checking answer keys and content accuracy, accessibility testing. | subject files, learning-science-and-game-design.md §6 | EDU-13 Classroom Teacher Advisor (K–5); OPS-02 Content Operations Manager; TEC-06 QA & Test Engineer | 3 |
| SK-26 | **Progress reporting & dashboards** | Plain-language progress reports for parents and teachers, mastery tied to standards, engagement metrics. | learning-science-and-game-design.md §5 | BUS-05 School & District Partnerships Lead; EDU-13 Classroom Teacher Advisor (K–5); PRD-01 Product Manager; PRD-03 Child UX / Interaction Designer; TEC-05 Learning Analytics & Data Analyst | 5 |
| SK-27 | **Playtesting with children** | Plan consented studies with children, observe them, interview parents and teachers, and turn findings into design changes. | learning-science-and-game-design.md §3 | CHD-01 Child Development Psychologist; EDU-02 Early Childhood (Pre-K–K) Specialist; EDU-13 Classroom Teacher Advisor (K–5); PRD-02 Game Designer; PRD-06 UX Researcher & Playtest Lead | 5 |
| SK-28 | **Market & competitive analysis** | Market size, competitors, positioning, choosing between selling to families or to schools. | README.md (key takeaways), standards-frameworks-overview.md (state differences) | BUS-01 EdTech Business Strategist; BUS-02 Finance & Monetization Analyst; BUS-03 Marketing Strategist (Parents & Educators); BUS-05 School & District Partnerships Lead; PRD-01 Product Manager | 5 |
| SK-29 | **Financial modeling & pricing** | Revenue models, pricing tiers, cost per user, lifetime value vs. cost to acquire a user, budgets, grants and funding. | — | BUS-01 EdTech Business Strategist; BUS-02 Finance & Monetization Analyst; BUS-05 School & District Partnerships Lead; PRD-01 Product Manager | 4 |
| SK-30 | **Marketing to parents & educators** | Messaging, channels and campaigns aimed at adults, following the rules on advertising to children. | learning-science-and-game-design.md §4, §7 | BUS-03 Marketing Strategist (Parents & Educators); BUS-04 App Store & Growth Specialist; BUS-05 School & District Partnerships Lead | 3 |
| SK-31 | **App store rules & listings** | Apple Kids category and Google family-program requirements, parental gates, store listings, release process. | learning-science-and-game-design.md §7 | BUS-04 App Store & Growth Specialist; LEG-01 Children's Privacy & Compliance Counsel; PRD-01 Product Manager; TEC-02 Mobile / Front-End Game Engineer; TEC-07 DevOps & Cloud Engineer | 5 |
| SK-32 | **School & district sales** | District purchasing, student-data agreements, add-on packs for state standards, teacher onboarding. | standards-frameworks-overview.md, learning-science-and-game-design.md §7 | BUS-01 EdTech Business Strategist; BUS-05 School & District Partnerships Lead; EDU-01 Curriculum Standards Architect; LEG-01 Children's Privacy & Compliance Counsel | 4 |
| SK-33 | **Product requirements & roadmapping** | Write requirements and user stories, prioritize, plan releases (for example, putting speech recognition in a later phase). | all docs | BUS-01 EdTech Business Strategist; OPS-01 Program / Project Manager; PRD-01 Product Manager; TEC-01 Solutions Architect | 4 |
| SK-34 | **Project planning & delivery** | Schedules, dependency tracking, risk logs, status reports, coordinating hand-offs between agents. | — | OPS-01 Program / Project Manager; OPS-02 Content Operations Manager; PRD-01 Product Manager; TEC-07 DevOps & Cloud Engineer | 4 |
| SK-35 | **Content pipeline operations** | Content workflow (draft, expert review, bias review, QA, publish), versioning, coverage tracking for each skill ID. | standards-frameworks-overview.md §3 | EDU-01 Curriculum Standards Architect; EDU-10 Children's Content Writer; OPS-02 Content Operations Manager; TEC-06 QA & Test Engineer | 4 |
| SK-36 | **Customer support & parent data requests** | Support processes, help center, handling parents' requests to see or delete data, feedback loops. | learning-science-and-game-design.md §7 | LEG-01 Children's Privacy & Compliance Counsel; OPS-03 Customer Support & Parent Success Lead; TEC-03 Backend & API Engineer | 3 |
| SK-37 | **AI content generation with safeguards** | Use AI to draft questions under human review, check outputs against standards and for bias, and filter for safety. | standards-frameworks-overview.md §3, subject files | CHD-02 Cultural Responsiveness & Bias Reviewer; EDU-10 Children's Content Writer; OPS-02 Content Operations Manager; TEC-09 AI Content & Speech Engineer | 4 |
| SK-38 | **Speech recognition for child voices (later phase)** | Children's speech recognition, on-device processing, measuring reading speed (words correct per minute), and the privacy rules for voice data. | reading-foundational-skills.md §5, learning-science-and-game-design.md §7 | EDU-04 Early Literacy & Phonics Specialist; LEG-01 Children's Privacy & Compliance Counsel; TEC-09 AI Content & Speech Engineer | 3 |
| SK-39 | **Child well-being & screen time** | Session length by age, healthy stopping points, avoiding anxiety triggers such as forced timers. | learning-science-and-game-design.md §3–4 | CHD-01 Child Development Psychologist; EDU-02 Early Childhood (Pre-K–K) Specialist; PRD-01 Product Manager; PRD-02 Game Designer | 4 |
| SK-42 | **Supabase Auth** | Grown-up accounts with supabase-js: email and password sign up, log in, log out and reset; Continue with Google; redirect URLs on Netlify; publishable vs secret keys; verifying access tokens server-side in Netlify Functions. | security.md, decisions/0001–0007; notes in knowledge/supabase-auth-engineer/ | TEC-03 Backend & API Engineer; TEC-10 Supabase Auth Engineer | 2 |
| SK-43 | **Supabase row level security** | The profiles table linked to auth.users, read-own-row policies, a role column users can never change, the new-user trigger, grants, and policy tests. | security.md, decisions/0002, 0008; notes in knowledge/supabase-auth-engineer/ | TEC-03 Backend & API Engineer; TEC-08 Security Engineer; TEC-10 Supabase Auth Engineer | 3 |

### Most widely shared skills

- **SK-02 Pre-K–5 grade-level content knowledge**: 16 agents
- **SK-18 Child privacy compliance**: 14 agents
- **SK-01 Standards alignment & skill tagging**: 12 agents
- **SK-03 Question writing**: 11 agents
- **SK-04 Diagnosing mistakes & giving feedback**: 8 agents
- **SK-06 Applying how kids learn best**: 8 agents

The most widely shared skills, starting with **SK-02 (grade-level content knowledge)**, **SK-18 (child privacy compliance)** and **SK-01 (standards alignment)**, are good candidates for **shared skill modules** that many agents load, rather than writing each one again per agent.

---

## Part 3 — Agent → skills index

| ID | Agent | Skills |
|---|---|---|
| EDU-01 | Curriculum Standards Architect | SK-01, SK-02, SK-32, SK-35 |
| EDU-02 | Early Childhood (Pre-K–K) Specialist | SK-01, SK-02, SK-03, SK-06, SK-09, SK-14, SK-27, SK-39 |
| EDU-03 | Math Education Specialist | SK-01, SK-02, SK-03, SK-04, SK-06 |
| EDU-04 | Early Literacy & Phonics Specialist | SK-01, SK-02, SK-03, SK-04, SK-05, SK-13, SK-14, SK-38 |
| EDU-05 | Reading Comprehension & Language Arts Specialist | SK-01, SK-02, SK-03, SK-04, SK-05 |
| EDU-06 | Science Education Specialist | SK-01, SK-02, SK-03, SK-04, SK-05 |
| EDU-07 | Social Studies Education Specialist | SK-01, SK-02, SK-03, SK-05, SK-16 |
| EDU-08 | Learning Scientist / Instructional Designer | SK-02, SK-04, SK-06, SK-07, SK-10, SK-13 |
| EDU-09 | Assessment & Psychometrics Specialist | SK-01, SK-02, SK-03, SK-04, SK-06, SK-07, SK-08 |
| EDU-10 | Children's Content Writer | SK-01, SK-02, SK-03, SK-05, SK-16, SK-17, SK-19, SK-35, SK-37 |
| EDU-11 | Special Education & Learning Differences Specialist | SK-02, SK-12, SK-13 |
| EDU-12 | English Learner & Bilingual Specialist | SK-02, SK-03, SK-05, SK-14, SK-16, SK-17 |
| EDU-13 | Classroom Teacher Advisor (K–5) | SK-01, SK-02, SK-03, SK-13, SK-25, SK-26, SK-27 |
| CHD-01 | Child Development Psychologist | SK-06, SK-09, SK-10, SK-11, SK-27, SK-39 |
| CHD-02 | Cultural Responsiveness & Bias Reviewer | SK-05, SK-16, SK-37 |
| PRD-01 | Product Manager | SK-02, SK-06, SK-10, SK-11, SK-18, SK-26, SK-28, SK-29, SK-31, SK-33, SK-34, SK-39 |
| PRD-02 | Game Designer | SK-02, SK-04, SK-06, SK-09, SK-10, SK-11, SK-27, SK-39 |
| PRD-03 | Child UX / Interaction Designer | SK-09, SK-10, SK-12, SK-15, SK-18, SK-26 |
| PRD-04 | Art Director & Character Designer | SK-09, SK-12, SK-15, SK-16, SK-19 |
| PRD-05 | Audio & Voice Director | SK-12, SK-14, SK-17, SK-19 |
| PRD-06 | UX Researcher & Playtest Lead | SK-09, SK-27 |
| TEC-01 | Solutions Architect | SK-07, SK-18, SK-20, SK-21, SK-22, SK-23, SK-24, SK-33 |
| TEC-02 | Mobile / Front-End Game Engineer | SK-09, SK-12, SK-14, SK-17, SK-21, SK-22, SK-31 |
| TEC-03 | Backend & API Engineer | SK-07, SK-18, SK-20, SK-21, SK-23, SK-36, SK-42, SK-43 |
| TEC-04 | Adaptive Learning / ML Engineer | SK-04, SK-06, SK-07, SK-08, SK-21, SK-23 |
| TEC-05 | Learning Analytics & Data Analyst | SK-08, SK-18, SK-26 |
| TEC-06 | QA & Test Engineer | SK-12, SK-22, SK-25, SK-35 |
| TEC-07 | DevOps & Cloud Engineer | SK-18, SK-20, SK-23, SK-24, SK-31, SK-34 |
| TEC-08 | Security Engineer | SK-18, SK-20, SK-24, SK-43 |
| TEC-09 | AI Content & Speech Engineer | SK-02, SK-03, SK-18, SK-37, SK-38 |
| TEC-10 | Supabase Auth Engineer | SK-18, SK-20, SK-42, SK-43 |
| LEG-01 | Children's Privacy & Compliance Counsel | SK-11, SK-18, SK-31, SK-32, SK-36, SK-38 |
| LEG-02 | Intellectual Property & Contracts Counsel | SK-19 |
| BUS-01 | EdTech Business Strategist | SK-28, SK-29, SK-32, SK-33 |
| BUS-02 | Finance & Monetization Analyst | SK-11, SK-28, SK-29 |
| BUS-03 | Marketing Strategist (Parents & Educators) | SK-11, SK-15, SK-16, SK-17, SK-18, SK-28, SK-30 |
| BUS-04 | App Store & Growth Specialist | SK-11, SK-18, SK-30, SK-31 |
| BUS-05 | School & District Partnerships Lead | SK-01, SK-18, SK-26, SK-28, SK-29, SK-30, SK-32 |
| OPS-01 | Program / Project Manager | SK-33, SK-34 |
| OPS-02 | Content Operations Manager | SK-01, SK-19, SK-21, SK-25, SK-34, SK-35, SK-37 |
| OPS-03 | Customer Support & Parent Success Lead | SK-18, SK-36 |

---

## Notes for building the agents

- **Shared knowledge base:** every agent should be able to read the `docs/` folder. Treat `standards-frameworks-overview.md` (skill IDs and question details) and `learning-science-and-game-design.md` (design principles, COPPA) as required reading for all agents.
- **Review gates (who approves what):**
  - Educational content: subject specialist (EDU-03 to EDU-07) → Assessment (EDU-09) → Bias review (CHD-02) → QA (TEC-06), run by Content Ops (OPS-02).
  - Anything that collects data or tracks use: Privacy Counsel (LEG-01) and Security (TEC-08) must approve.
  - Accounts, roles, keys and row level security: Supabase Auth Engineer (TEC-10) designs; Security (TEC-08) approves.
  - Rewards, monetization and growth features: Child Development Psychologist (CHD-01) must approve, against the ethical design rules (SK-11).
- **Human sign-off is still required** for legal advice (LEG-01, LEG-02), financial commitments (BUS-02) and anything published to children. Agents advise; people decide.
- **Possible later additions:** a Data Protection Officer for markets that follow GDPR, a separate translation team for each language, and a Teacher Professional-Development Lead if the school channel grows.

---

## Part 4 — How the team is built in Claude Code

Every role above exists as a Claude Code **project subagent** in `.claude/agents/`, and every skill as a **project skill** in `.claude/skills/<skill-name>/SKILL.md`. Each agent preloads its skills through the `skills:` list in its frontmatter, matching Part 3. See `CLAUDE.md` for how to use the team.

**Two coordinating agents were added on top of the 41 experts (43 agents in total):**

| Agent | Job | Skills |
|---|---|---|
| `orchestrator` | Takes any question, decides which experts to bring in, has them work together (in parallel where possible, with the required review gates), and returns one combined answer | SK-40 |
| `meta-agent` | Creates new agents and skills, improves existing ones, and keeps the team valid and in sync | SK-40, SK-41 |

**Skills added for them:**

| Skill ID | Skill (folder) | What it covers | Used by |
|---|---|---|---|
| SK-40 | Team orchestration (`team-orchestration`) | Team directory, routing guide, review gates, collaboration procedure, combined answer format | orchestrator; meta-agent |
| SK-41 | Agent & skill authoring (`agent-skill-authoring`) | Claude Code subagent and skill formats, team conventions, sync checklist, validator script | meta-agent |

There is also a command, `/ask-experts [question]`, which runs the orchestrator on a question.

Each agent also has a model ("brain"), a personality (name, voice, working style) and a knowledge folder at `knowledge/<agent-name>/`. See `docs/agent-brains.md`.

**Skill folder names for SK-01 to SK-39, SK-42 and SK-43:** SK-01 `standards-alignment`, SK-02 `grade-level-content`, SK-03 `item-writing`, SK-04 `misconception-feedback`, SK-05 `passage-authoring`, SK-06 `learning-science`, SK-07 `adaptive-learning-modeling`, SK-08 `psychometrics`, SK-09 `age-appropriate-ux`, SK-10 `game-motivation-design`, SK-11 `ethical-kids-design`, SK-12 `accessibility-wcag`, SK-13 `learning-differences-support`, SK-14 `audio-narration`, SK-15 `visual-character-design`, SK-16 `bias-cultural-review`, SK-17 `ell-localization`, SK-18 `child-privacy-compliance`, SK-19 `copyright-licensing`, SK-20 `security-engineering`, SK-21 `content-data-model`, SK-22 `game-client-development`, SK-23 `backend-api-data`, SK-24 `cloud-devops`, SK-25 `qa-testing`, SK-26 `progress-reporting`, SK-27 `child-playtesting`, SK-28 `market-analysis`, SK-29 `financial-modeling`, SK-30 `parent-educator-marketing`, SK-31 `app-store-compliance`, SK-32 `school-district-sales`, SK-33 `product-roadmapping`, SK-34 `project-delivery`, SK-35 `content-pipeline-ops`, SK-36 `support-data-requests`, SK-37 `ai-content-generation`, SK-38 `child-speech-recognition`, SK-39 `child-wellbeing`, SK-42 `supabase-auth`, SK-43 `supabase-row-level-security`.
