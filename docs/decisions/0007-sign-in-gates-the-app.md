# 0007. A grown-up sign-in gates the app; kid mode then runs without a login

- Status: Proposed
- Date: 2026-12-11
- Deciders: owner; review by `child-ux-designer`, `early-childhood-specialist`, `child-development-psychologist`, `security-engineer`, `privacy-compliance-counsel`, `game-client-engineer`, `qa-engineer`
- Amends: 0005 (the kids' area still makes no network calls, but it now checks a local "this device is set up" flag)

## Context
The owner wants the create-account / sign-in screen to **gate access to the app**: a grown-up signs in, creates a profile for each child, and from then on the app is kid-friendly. Today the app opens straight to the kids' player list with no login (`docs/app.md`). The app is an installable PWA that works offline, and a Pre-K child may be mid-mission when a session expires or the network drops.

## Decision
**Flow**
1. **First launch on a device:** a grown-up screen (`/account/`): "Grown-ups: sign in or create an account to set up Cosmo's Star Academy." Email + password or Continue with Google (0001). Needs a network connection, once.
2. **Set up children:** the grown-up creates one or more child profiles (nickname, grade, robot avatar; see 0008, 0009). Kids can choose their own robot later in kid mode.
3. **Kid mode:** the device is now "set up". The app opens to the kids' player picker (big picture buttons, read-aloud). No login, no email, no passwords for kids, ever.

**What "set up" means on the device**
- The grown-ups area writes a small local record: `{ linkedAt, accountId }` (the Supabase user id; no email, no tokens). The kids' area reads only this flag: present → kid mode; absent → send to `/account/`.
- This gate is a **product and consent boundary, not a security boundary**: the kids' data is on the device anyway (0008).

**Offline and session expiry (installed PWA)**
- **Kid mode never needs the network or a valid session.** An expired access token, a dead refresh token or no internet never interrupts play.
- **Never kick a child out mid-mission.** If the app learns (next time it's online in the grown-ups area) that the account was deleted or signed out everywhere, it finishes the current mission, then shows a friendly Cosmo screen: "Ask a grown-up to sign in again." Kid progress on the device is kept until the grown-up deletes it.
- The grown-ups area refreshes the session when it's opened online. Offline, the grown-ups area shows local settings (behind the gate) but anything that needs the account (change password, delete account) says "Connect to the internet to do this."

**Keeping kid mode separate from grown-up screens**
- Kid screens contain no sign-in prompts, account links, emails or prices. The only door to grown-up screens is the existing **grown-ups gate** (adult math question), placed in a corner, not in the play flow.
- **Re-authentication** (password again, or Google again) is required for sensitive actions: delete a child profile, delete all data, delete the account, change email or password, and (if 0008 Option B is adopted) export data. The gate question alone is enough for settings like grade changes.
- Leaving grown-up screens returns to the kid picker; grown-up screens auto-return to kid mode after a few minutes without input (proposal: 5 minutes).

## Consequences
- Every new install needs a grown-up and a network connection once. Help text and the store listing must say so.
- The kids' area code gains one read of a local flag; the no-network test rule for the kids' area stays (0005).
- Existing players saved before this change: on first launch after the update, ask a grown-up to sign in, then keep the existing players (no data loss).
- Tests (Phase 2): kid mode works with the network off and an expired session; mission is never interrupted; no grown-up screen is reachable without the gate.

## Open questions
- Should a family be able to try the app before creating an account (a "try one mission" demo)? Recommended for reviewers and app stores; owner decides.
- Auto-return timeout length.


## Review outcome (2026-12-11)
Reviewed by experts; their full notes are in [`reviews/`](./reviews/). Status stays **Proposed** until the owner accepts. These changes are adopted and override anything above that conflicts:
- The grown-up enters only the nickname and grade. The child builds the avatar after a "Hand the device to your child" hand-off screen (UX).
- Replace the typed 6–9 multiplication gate (solvable by grade 3–5 children) with a harder, varied adult challenge, locked out after repeated wrong tries (UX).
- Short idle timeout on grown-up pages; fresh sign-in for destructive actions (security).
- A "try one mission" demo for app-store reviewers is part of this decision and must collect no data. Owner to confirm (UX, privacy).

## Sources
- `docs/app.md`; `docs/learning-science-and-game-design.md` §3 (design by age), §7 (COPPA, parental gate)
- ADRs 0001, 0005, 0008
