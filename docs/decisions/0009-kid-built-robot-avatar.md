# 0009. Kids build their own robot-astronaut avatar (Boy / Girl style and color)

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `game-designer`, `art-director`, `child-ux-designer`, `early-childhood-specialist`, `bias-cultural-reviewer`, `child-development-psychologist`, `special-education-specialist`

## Context
The owner wants kids to create their own astronaut robot avatar with simple options: **Boy/Girl** and **the robot's color**. Today the player avatar is an emoji picked from a row (`app/js/main.js`), and Cosmo is shown as the 🤖 emoji. The character design itself must be original (0010).

## Decision
**Builder (kid mode, three taps or fewer)**
1. **Style:** picture buttons, read aloud. Three picture cards in one row: **"Boy robot"**, **"Girl robot"** and **"Just a robot"**. The owner approved the third card on 2026-12-11, so no child feels forced to pick. The cards appear in random order with nothing pre-selected, and none is labeled "other".
2. **Color:** 8 big swatches, each with its name read aloud and a small pattern or icon so color isn't the only cue (accessibility, `docs/learning-science-and-game-design.md` §6).
3. **Done:** the robot waves and says the child's nickname (read aloud). A **"Surprise me!"** button picks for them.

**Inclusive design rules**
- Every color and every future extra is available to every style; no "boy colors" or "girl colors", and no default of blue for boys or pink for girls.
- Boy and Girl styles differ only slightly and not by stereotype (no eyelashes, bows, lipstick or muscles). Proposal: a different antenna tip and cheek-light shape. `bias-cultural-reviewer` and `art-director` approve the final art.
- Labels are pictures first; the spoken label is the word the owner chose ("Boy robot", "Girl robot", "Just a robot").
- Kids can change their robot at any time; no cost, no unlock.

**Pre-K and K** (`early-childhood-specialist`, `docs/learning-science-and-game-design.md` §3): tap only, no typing, no drag; every choice read aloud and replayable; large targets; no more than one decision per screen; a preview of the robot always visible.

**Optional extras (later, only if the reviewers agree it stays simple):** helmet shape, antenna, visor, one category at a time, 3–4 choices each, all free and all available from the start. Not tied to stars or rewards unless `child-development-psychologist` approves (no grind, no scarcity, no purchases).

**Data:** avatar settings are short enum codes (for example `{ style: 'robot', color: 'teal' }`). No photos, no face images, no free text. Stored with the child profile (0008: on the device in Phase 2).

## Consequences
- Needs original layered art (body, style detail, color tint) in the Cosmo family (0010), drawn as SVG to keep the app small and offline.
- Audio: new narration lines for every option (`audio-voice-director`).
- Tests: every style × color renders; every option has an accessible name and audio.

## Open questions for the owner
- ~~Add "Just a robot" as a third style?~~ Decided 2026-12-11: yes (owner).
- Which extras, if any, for the first version? (Recommended: none; add one category after playtesting.)

## Note on how this was written
The reviewers listed above could not be called in the session that wrote this ADR; their review is still required before it's accepted.


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- Labels "Boy robot" and "Girl robot" with pictures first. **"Just a robot"** is the third card in the same row (not "other"). Owner approved 2026-12-11.
- Store neutral codes (`style_a`, `style_b`, `style_c`), never "boy" or "girl". Keep the style out of reports, analytics and any server sync (privacy, UX).
- Randomize the card order, pre-select nothing, no gendered default colors, all 8 colors for every style. Styles differ only by small details, with no bows or eyelashes (UX).
- Pre-K/K: every card is read aloud and replayable, focus is visible, Back keeps the preview. "Three short screens" (style, color, done) instead of "three taps or fewer" (UX).

## Sources
- `docs/learning-science-and-game-design.md` §3, §4, §6; `docs/app.md`
