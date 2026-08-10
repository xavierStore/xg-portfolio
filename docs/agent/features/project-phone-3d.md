# Project Phone 3D

## Goal
- Add one restrained interactive 3D phone to the project showcase and publish it to the existing private Sites preview first.

## Scope
- In scope: one Three.js phone, project-aware screen changes, gentle pointer motion, responsive fallback, reduced-motion behavior, and Sites deployment.
- Out of scope: additional 3D objects, GitHub Pages deployment, project-content changes, and visual changes elsewhere on the page.

## Discovered Context
- 2026-08-10: The project showcase is a vertical list of three native disclosures using local square gallery images.
- 2026-08-10: The portfolio already uses white, ink, and blue as its primary visual system and already respects reduced motion.

## Assumptions
- 2026-08-10: One contained 3D moment is enough; keeping the rest of the page unchanged avoids overwhelming normal visitors.
- 2026-08-10: Tablet and mobile use a still project image instead of WebGL to protect clarity and performance.

## Questions And Answers
- 2026-08-10: Should the restrained 3D phone be implemented? The user approved it and requested the Sites version first.

## Decisions
- 2026-08-10: Use raw Three.js rather than a React wrapper so the effect adds only one runtime dependency and stays locally contained.
- 2026-08-10: Change the phone screen as project cards enter the viewport; do not make the 3D element sticky.

## Blockers

## Implementation Notes
- 2026-08-10: Added a lazily loaded raw Three.js scene built from simple phone geometry and the existing local project images.
- 2026-08-10: The phone updates as project cards enter view, pauses while offscreen, and falls back to a still CSS phone on tablet, mobile, reduced-motion, or WebGL failure.

## Validation
- 2026-08-10: `npm test` passed the production build and all rendered-page checks; Three.js remains a separate lazy chunk.

## Review And Feedback

## Reusable Learnings

## Follow-ups
- Publish to GitHub Pages only after the user approves the Sites version.
