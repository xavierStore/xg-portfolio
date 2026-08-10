# Project Phone 3D

## Goal
- Add one restrained interactive 3D phone to the project showcase and publish it to the existing private Sites preview first.

## Scope
- In scope: one fully visible Three.js phone, a generic app interface, gentle pointer motion, responsive fallback, reduced-motion behavior, Sites deployment, and the approved GitHub Pages release.
- Out of scope: additional 3D objects and broader visual changes elsewhere on the page.

## Discovered Context
- 2026-08-10: The project showcase is a vertical list of three native disclosures using local square gallery images.
- 2026-08-10: The portfolio already uses white, ink, and blue as its primary visual system and already respects reduced motion.

## Assumptions
- 2026-08-10: One contained 3D moment is enough; keeping the rest of the page unchanged avoids overwhelming normal visitors.
- 2026-08-10: Tablet and mobile use a still generic phone instead of WebGL to protect clarity and performance.

## Questions And Answers
- 2026-08-10: Should the restrained 3D phone be implemented? The user approved it and requested the Sites version first.
- 2026-08-10: Should the approved version be published to GitHub Pages? The user approved it and also requested an XG. favicon and a friendlier experience heading.

## Decisions
- 2026-08-10: Use raw Three.js rather than a React wrapper so the effect adds only one runtime dependency and stays locally contained.
- 2026-08-10: Keep the phone independent from the project cards and do not make the 3D element sticky.

## Blockers

## Implementation Notes
- 2026-08-10: Added a lazily loaded raw Three.js scene built from simple phone geometry and a generic blue-and-white app interface.
- 2026-08-10: The phone pauses while offscreen and falls back to a still CSS phone on tablet, mobile, reduced-motion, or WebGL failure.
- 2026-08-10: The canvas renders once before replacing the fallback and is no longer tied to the page reveal observer.
- 2026-08-10: Desktop visitors can drag to rotate the model; keyboard visitors can rotate it with the arrow keys.
- 2026-08-10: Replaced the portrait favicon with the compact XG. brand mark and changed the experience heading to “Here’s what I’ve been up to.”

## Validation
- 2026-08-10: `npm test` passed the production build and all rendered-page checks; Three.js remains a separate lazy chunk.
- 2026-08-10: `npm run build:pages` exported the complete interactive phone, XG. favicon, and updated experience heading with repository-safe asset paths.

## Review And Feedback
- 2026-08-10: The first version cropped the device and made the real project screenshot hard to read. Replaced it with a fully framed generic 3D phone.
- 2026-08-10: The phone could disappear during scrolling and did not feel interactive enough. Removed reveal gating and added direct rotation controls.

## Reusable Learnings

## Follow-ups
- None.
