# Review: ADRs 0007 and 0009 — child-ux-designer (Mei), 2026-12-11

**Verdicts:** 0007: Accept with changes (it keeps kid mode offline and never interrupts a mission). 0009: Accept with changes (the Boy/Girl labels and stored values need adjusting).

## Flow
1. **Sign-in (adult).** Email and password, or Google. Plain text with labels for screen readers. A child never sees this screen.
2. **Add child (adult).** The adult enters a nickname and grade, then sees "Hand the device to your child". The adult does not pick the avatar.
3. **Hand-off screen.** A big Cosmo, read aloud: "Hi, space cadet! Let's build your robot." One big Start button.
4. **Style (child).** Large picture cards, each read aloud and replayable, with a live robot preview. Pre-K/K: one decision per screen, tap targets of 75 px or more.
5. **Color (child).** Eight swatches, each with a spoken name and a pattern cue. Grades 3–5 can also see the names as text. A "Surprise me!" button.
6. **Done (child).** The robot waves and says the nickname, then the child goes to the star map. "Change my robot" is always free.

Pre-K/K: tap only, with no typing, dragging or timers. Grades 3–5 get a faster single-screen builder.

## Boy/Girl, inclusively
- Show pictures first, labeled "Boy robot" and "Girl robot". Add a third card, "Just a robot" (recommended), in the same row. Don't label it "other".
- The styles differ only by small details (an antenna tip, the shape of the cheek lights). No bows or eyelashes.
- All 8 colors work with every style. No default tint, and no pink or blue defaults.
- Randomize the order of the cards, with nothing pre-selected.
- Store opaque codes (`style_a`, `style_b`, `style_c`), not "boy" or "girl". Keep the style out of reports and analytics.
- The child picks, and can change it at any time.

## Required changes
1. 0007 Decision step 2: the adult creates only the nickname and grade; the child builds the avatar.
2. 0007: specify the adult-to-child hand-off screen.
3. 0007 re-authentication: the current gate (a typed multiplication question with numbers 6–9) can be solved by children in grades 3–5. Use a harder or varied adult challenge, and lock it out after wrong tries.
4. 0007: put a "try one mission" demo for app-store reviewers in the ADR itself.
5. 0009: use the labels "Boy robot" and "Girl robot", make "Just a robot" part of the decision, and randomize the order.
6. 0009 Data: use neutral style codes and exclude the style from reports and analytics.
7. 0009 Pre-K/K: every card is read aloud and replayable, focus is visible, and Back keeps the preview.
8. 0009: change "three taps or fewer" to "three short screens".
9. app/js/main.js `home()`: replace the reading-heavy "Grown-ups: tap 🔒…" line with an icon-only lock (to do when building).
10. app/js/main.js `welcome()`: the "No sign-up" copy becomes false once 0007 is built.

Open: playtest the hand-off and Pre-K card comprehension; the 5-minute auto-return timeout is untested.
Hand-offs: early-childhood-specialist, bias-cultural-reviewer, art-director, child-development-psychologist, privacy-compliance-counsel, ux-researcher.
