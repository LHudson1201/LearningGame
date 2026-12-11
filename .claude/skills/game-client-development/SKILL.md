---
name: game-client-development
description: "Build the cross-platform, tablet-first game client: touch/drag input, animation, audio, offline mode, performance. Use when planning or writing client code."
user-invocable: false
---

# Cross-platform game client development

**Skill SK-22.** Build the tablet and phone game: touch and drag input, animation, audio, offline mode, performance.

**Used by:** `game-client-engineer`, `qa-engineer`, `solutions-architect`

**Sources in this project** (in `docs/`): learning-science-and-game-design.md §3

## Key knowledge
- Tablet-first, also phones; offline play with sync when online.
- Touch targets ~2 cm for young kids; tap and drag only for Pre-K–K.
- Audio playback with word-level timing for read-along.
- Accessibility: reduced motion, captions, scalable text, screen-reader labels on parent screens.
- No third-party ad or tracking SDKs; parental gate component.
- Localization-ready strings.

## Procedure
1. Confirm the feature's age band and UX rules.
2. Choose components and state handling; plan offline behavior.
3. Implement with accessibility and privacy rules in place.
4. Write tests and check on small and large devices.

## Output
A technical plan or code with notes on accessibility, privacy and testing.
