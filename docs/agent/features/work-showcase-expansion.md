# Work Showcase Expansion

## Goal
- Turn the short project accordion into a fuller, evidence-led showcase of Xavier's product work and development workflow.

## Scope
- In scope: five vertical project stories, local imagery, official Shopping App screenshots, four engineering problem stories, one AI workflow chapter, a native image viewer, responsive layout, and Sites deployment.
- Out of scope: horizontal scrolling, new dependencies, invented product metrics, and Ufresh without credible visual evidence.

## Discovered Context
- 2026-08-10: The POS codebase has a shared payment service contract for setup, create, and verify operations, with provider-specific implementations kept separate.
- 2026-08-10: POS order completion supports a local-first path with background sync and duplicate-order protection.
- 2026-08-10: Existing repositories contain reusable POS artwork. The official Shopping App page provides current product screenshots.

## Assumptions
- 2026-08-10: The existing EasyStore, Workz2gether, and ChilliBuddy images are suitable portfolio evidence.

## Decisions
- 2026-08-10: Keep every viewport on a normal vertical reading flow.
- 2026-08-10: Use alternating project rows only on desktop; stack image then copy on tablet and mobile.
- 2026-08-10: Keep the 3D phone as the only heavy effect and use native dialog for image viewing.
- 2026-08-10: Present AI as an owned engineering workflow: understand, plan, build reusable playbooks, then review and ship.
- 2026-08-10: Payment work belongs in the project showcase, not in the homepage introduction.
- 2026-08-10: Exclude Ufresh from the project showcase until credible product imagery is available.

## Validation
- 2026-08-10: `npm test` passed the production build and all rendered-page checks.
- 2026-08-10: `npm run build:pages` completed the repository-path static export with all local assets.

## Follow-ups
- Publish the approved Sites version to GitHub Pages when requested.
