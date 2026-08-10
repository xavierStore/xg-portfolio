# Project Phone 3D

## Goal
- Turn the restrained phone into a small product playground that stays polished, useful, and fast across devices.

## Scope
- In scope: one fully visible Three.js phone, a blue platform, a few floating product objects, abstract interface motion, drag and remix interactions, a mobile opt-in, bottom mobile navigation, reduced-motion behavior, and Sites deployment.
- Out of scope: extra 3D scenes elsewhere on the page, imported models, particles, and logo clouds.

## Discovered Context
- 2026-08-10: The project showcase is a vertical list of three native disclosures using local square gallery images.
- 2026-08-10: The portfolio already uses white, ink, and blue as its primary visual system and already respects reduced motion.

## Assumptions
- 2026-08-10: One contained 3D moment is enough; keeping the rest of the page unchanged avoids overwhelming normal visitors.
- 2026-08-10: Tablet and mobile show the complete still composition first and load WebGL only after the visitor chooses to play with it.

## Questions And Answers
- 2026-08-10: Should the restrained 3D phone be implemented? The user approved it and requested the Sites version first.
- 2026-08-10: Should the approved version be published to GitHub Pages? The user approved it and also requested an XG. favicon and a friendlier experience heading.
- 2026-08-10: Should the phone become a richer product playground? The user approved the platform, floating interface pieces, abstract screen motion, drag rotation, tap remix, and mobile opt-in direction.
- 2026-08-10: Should mobile navigation move to the bottom? The user asked for the more reachable bottom placement.

## Decisions
- 2026-08-10: Use raw Three.js rather than a React wrapper so the effect adds only one runtime dependency and stays locally contained.
- 2026-08-10: Keep the phone independent from the project cards and do not make the 3D element sticky.
- 2026-08-10: Keep the richer scene to five supporting objects and one platform. Mobile and tablet load it only after an explicit tap.
- 2026-08-10: Keep tablet navigation at the top and move phone-sized navigation to the bottom safe area.

## Blockers

## Implementation Notes
- 2026-08-10: Added a lazily loaded raw Three.js scene built from simple phone geometry and a generic blue-and-white app interface.
- 2026-08-10: The phone pauses while offscreen and falls back to a still CSS phone on tablet, mobile, reduced-motion, or WebGL failure.
- 2026-08-10: The canvas renders once before replacing the fallback and is no longer tied to the page reveal observer.
- 2026-08-10: Desktop visitors can drag to rotate the model; keyboard visitors can rotate it with the arrow keys.
- 2026-08-10: Replaced the portrait favicon with the compact XG. brand mark and changed the experience heading to “Here’s what I’ve been up to.”
- 2026-08-10: Expanded the phone into a product playground with a blue platform, interface cards, code brackets, a cursor, and a sparkle. Drag rotates the group, while tap, Enter, or Space remixes the arrangement.
- 2026-08-10: Connected the supporting objects to scroll position in both directions without hiding the phone, and kept the abstract screen in gentle motion.
- 2026-08-10: Added a composed CSS still and a “Play with it” control for tablet and mobile. Reduced-motion visitors keep the still.
- 2026-08-10: Moved phone-sized section navigation to the bottom safe area and placed the back-to-top control above it.

## Validation
- 2026-08-10: `npm test` passed the production build and all rendered-page checks; Three.js remains a separate lazy chunk.
- 2026-08-10: `npm run build:pages` exported the complete interactive phone, XG. favicon, and updated experience heading with repository-safe asset paths.
- 2026-08-10: `npm test` passed the production build and all three rendered-site checks after the product playground and mobile navigation update.

## Review And Feedback
- 2026-08-10: The first version cropped the device and made the real project screenshot hard to read. Replaced it with a fully framed generic 3D phone.
- 2026-08-10: The phone could disappear during scrolling and did not feel interactive enough. Removed reveal gating and added direct rotation controls.

## Reusable Learnings

## Follow-ups
- Publish to GitHub Pages if the user wants this Sites-first iteration on the public repository too.
