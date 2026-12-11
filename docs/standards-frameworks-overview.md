# Standards & Frameworks Overview

How the app should decide what each grade level "should know," and how to tag content so the agent team works from one shared map.

## 1. Which standards to align to

| Subject | Pre-K (ages 3–5) | K–5 baseline | Notes |
|---|---|---|---|
| Math | Head Start ELOF — *Mathematics Development* domain | **Common Core State Standards for Mathematics (CCSS-M)** | Most states use CCSS-M or a close rewrite. CCSS-M names 3–4 "critical areas" per grade; weight content toward them. |
| Reading, vocabulary, spelling, grammar | Head Start ELOF — *Language & Communication* and *Literacy* domains | **Common Core ELA/Literacy**: Reading Literature (RL), Reading Informational (RI), Reading Foundational Skills (RF), Language (L), Writing (W), Speaking & Listening (SL) | Spelling lives in L.2 (conventions) and RF.3 (phonics). Vocabulary lives in L.4–L.6 and RL/RI.4. |
| Science | Head Start ELOF — *Scientific Reasoning* domain | **Next Generation Science Standards (NGSS)**, built on the NRC *Framework for K-12 Science Education* (2012) | About 20 states plus DC adopted NGSS outright; most others adopted standards based on the same Framework. |
| Social studies | ELOF (social & emotional, approaches to learning; no formal social studies domain) | **NCSS C3 Framework** (inquiry framework; states write their own content) | There is no national content standard, so content varies most by state here. |

### Differences between states (plan for overlays)
Several large states have replaced or renamed Common Core with their own standards. These are mostly similar in content but differ in order and wording:
- **Texas** — TEKS (Texas Essential Knowledge and Skills); Texas never adopted CCSS.
- **Florida** — B.E.S.T. Standards (math and ELA).
- **Virginia** — Standards of Learning (SOL).
- **Indiana, Oklahoma, South Carolina, Alabama, Arizona, others** — revised versions based on CCSS.
- **Science** — Texas, Florida and a few others use their own science standards rather than NGSS.

**Recommendation:** Build the core skill graph on CCSS + NGSS + ELOF. Store state mappings as a separate table (`skill_id → state_standard_code`) so state packs can be added without rewriting content.

## 2. Grade bands and age map

| App level | Typical age | Reading ability | Standards source |
|---|---|---|---|
| Pre-K | 3–5 (mostly 4) | Non-reader; may know some letters | ELOF Preschooler (36–60 months) |
| Kindergarten | 5–6 | Emerging; CVC words and early sight words by year end | CCSS K / NGSS K |
| Grade 1 | 6–7 | Beginning reader; decodes one-syllable words | CCSS 1 / NGSS 1 |
| Grade 2 | 7–8 | Developing reader; about 100 WCPM by spring | CCSS 2 / NGSS 2 |
| Grade 3 | 8–9 | Shifts from "learning to read" to "reading to learn" | CCSS 3 / NGSS 3 |
| Grade 4 | 9–10 | Reads independently; multi-syllable words | CCSS 4 / NGSS 4 |
| Grade 5 | 10–11 | Fluent; handles grade-level informational text | CCSS 5 / NGSS 5 |

## 3. Skill ID scheme (use for every question)

Format: `SUBJECT.GRADE.DOMAIN.SKILL`

- `SUBJECT`: `MATH`, `SCI`, `RF` (reading foundations), `RC` (reading comprehension), `VOC`, `SPL`, `GRM` (grammar/writing), `SS`
- `GRADE`: `PK`, `K`, `G1` … `G5`
- `DOMAIN`: use the standard's domain code where one exists (`OA`, `NBT`, `NF`, `MD`, `G` for math; `PS`, `LS`, `ESS`, `ETS` for science; `RL`, `RI` for reading)
- `SKILL`: short readable slug

Examples:
- `MATH.G2.NBT.ADD_WITHIN_100`
- `MATH.G3.NF.UNIT_FRACTIONS_NUMBER_LINE`
- `SCI.G4.ESS.WEATHERING_EROSION`
- `RF.G1.PHON.CONSONANT_DIGRAPHS`
- `SPL.G3.SUFFIX_DOUBLING_RULE`

### Suggested question metadata

```yaml
id: q_000123
skill_id: MATH.G2.NBT.ADD_WITHIN_100
standard_refs: [CCSS.MATH.CONTENT.2.NBT.B.5]
grade: G2
difficulty: 1-5          # 1 = intro, 3 = on grade, 5 = stretch
item_type: multiple_choice | drag_drop | tap_select | number_entry | audio_choice | sort | match | sequence
requires_reading: false  # true means the player must read text (avoid for PK–K)
audio_prompt: true
prerequisites: [MATH.G1.NBT.ADD_WITHIN_100_TENS_ONES]
distractors:
  - value: "43"
    misconception: forgot_to_regroup
hint_steps: ["Add the ones first.", "Do you have 10 or more ones? Make a ten."]
```

## 4. Content areas covered by grade (at a glance)

| Area | Pre-K | K | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|
| Counting & cardinality | ● | ● | | | | | |
| Add/subtract | intro | within 10 | within 20/100 | within 100/1000 | within 1000 | multi-digit | decimals |
| Multiply/divide | | | | arrays (intro) | ● within 100 | multi-digit | multi-digit, fractions |
| Fractions | | | halves/fourths (shapes) | halves/thirds/fourths | ● unit fractions | equivalence, + − | + − × ÷ |
| Phonological awareness | ● | ● | ● | | | | |
| Phonics/decoding | letters | CVC | blends, digraphs, CVCe | vowel teams | multisyllabic | morphology | morphology |
| Comprehension | listening | with prompting | ● | ● | ● | ● | ● |
| Science | inquiry | NGSS K | NGSS 1 | NGSS 2 | NGSS 3 | NGSS 4 | NGSS 5 |

## Sources
- CCSS: https://www.thecorestandards.org/read-the-standards/
- CCSS Math grade introductions (critical areas), e.g. Grade 5: https://www.thecorestandards.org/Math/Content/5/introduction/
- NGSS: https://www.nextgenscience.org/
- Head Start ELOF: https://headstart.gov/school-readiness/article/head-start-early-learning-outcomes-framework
- NCSS C3 Framework: https://www.socialstudies.org/standards/c3
