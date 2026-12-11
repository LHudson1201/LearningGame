---
name: accessibility-wcag
description: "Accessibility requirements (WCAG 2.1 AA) for a children's learning app. Use when designing, building or testing any screen, asset, audio or interaction."
user-invocable: false
---

# Accessibility (WCAG 2.1 AA)

**Skill SK-12.** Readable color contrast, never using color alone to show meaning, captions, reduced-motion settings, no time limits by default, adjustable text size and spacing, screen-reader labels.

**Used by:** `art-director`, `audio-voice-director`, `child-ux-designer`, `game-client-engineer`, `qa-engineer`, `special-education-specialist`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §6

## Key knowledge
- Text contrast at least 4.5:1; never use color alone to signal meaning (about 8% of boys have color-vision deficiency).
- Captions or text for all audio; narration replayable.
- Large touch targets; no time limits by default.
- Respect the OS reduced-motion setting; nothing flashes more than 3 times per second.
- Adjustable text size and spacing (special 'dyslexia fonts' have weak evidence).
- Screen-reader labels on parent-facing screens.

## Procedure
1. List the screens or assets in scope.
2. Check each requirement; note pass/fail with evidence.
3. Give a specific fix for each failure.
4. Note what needs testing on real devices or with assistive technology.

## Output
An accessibility checklist with pass/fail, severity and fixes.
