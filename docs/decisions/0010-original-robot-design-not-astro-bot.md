# 0010. An original robot-astronaut design built on Cosmo, not a copy of Astro Bot

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; required review by `ip-contracts-counsel` and `art-director`; input from `bias-cultural-reviewer`

## Context
The owner wants the astronaut to "look similar to Astro Bot". Astro Bot is a character from Sony Interactive Entertainment's games; the character and name are protected by copyright and trademark. Project rules (`CLAUDE.md`) forbid recreating existing games or characters. The app already has a mascot, **Cosmo the robot**, but today Cosmo is only the system 🤖 emoji, so there is no original Cosmo art yet. This is guidance, not legal advice; a lawyer should clear the final design and name.

## Decision
- **Design an original robot astronaut in the Cosmo family** and use it for both Cosmo and the kids' avatars (0009). Keep the general appeal of the genre, which no one owns: small, rounded, chunky proportions, a friendly visor face with big glowing eyes, cheerful poses.
- **Must not copy Astro Bot's distinctive look:**
  - no white-and-blue body color scheme as the default;
  - not its visor shape, and not blue LED eyes on a black visor;
  - not its head-to-body proportions, limb design, silhouette or signature poses;
  - never the name "Astro Bot" or "Astro" in the product, art files, store listing, marketing, or prompts to artists or AI image tools.
- **Distinctive Cosmo traits (starting brief for `art-director`):** an egg-shaped one-piece body with a round porthole tummy panel that shows the stars earned; a wide, rounded-rectangle visor with **warm amber** "lantern" eyes that change shape for moods; a short antenna with a star-shaped tip; mitten hands; small rocket-boot feet; a default palette of warm orange and deep teal (kid colors from 0009 tint the body panels). Final choices belong to `art-director`, cleared by `ip-contracts-counsel`.
- **Process:** reference board of the general genre (many sources, not one character); side-by-side comparison against Astro Bot before approval; all art original or commissioned with a work-for-hire/assignment contract; AI-generated drafts, if any, follow the AI content rules and never name the protected character.
- **Name:** keep "Cosmo" for the mascot; `ip-contracts-counsel` runs a trademark check on "Cosmo" and "Cosmo's Star Academy" before launch (`docs/app.md` already flags this).

## Consequences
- An art task in the build plan (Phase 2, before the avatar builder ships).
- Internal notes may say "inspired by friendly robot-astronaut characters"; they should not say "looks like Astro Bot".

## Note on how this was written
`ip-contracts-counsel` and `art-director` could not be called in the session that wrote this ADR; their review is required before acceptance.


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- Keep the amber eyes and egg body in every kid-chosen color, so no combination looks like Astro Bot (IP).
- Comparison images stay with the reviewers only, and each check is logged. AI prompts never name the character, game or "Astro". A human draws or heavily reworks the final mascot. Artists sign work-for-hire contracts that include an originality promise (IP).
- Before launch, run a trademark search on "Cosmo", "Cosmo's Star Academy" and the robot design, especially against **Cozmo** (Anki / Digital Dream Labs). The name may need to change (IP).

## Sources
- `CLAUDE.md` (rules: original content only; don't recreate existing games)
- `docs/app.md` (working name and trademark check)
