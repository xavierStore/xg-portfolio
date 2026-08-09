# GitHub Pages Hosting

## Goal
- Publish the portfolio from `xavierStore/xg-portfolio` using GitHub Pages.

## Scope
- In scope: portfolio README, static export, repository base path, and automatic deployment from `main`.
- Out of scope: removing the existing hosted version or adding a custom domain.

## Discovered Context
- 2026-08-10: The portfolio route is static, but the default vinext build emits a server bundle.
- 2026-08-10: Vinext supports `output: "export"`; GitHub Pages supports custom Actions artifacts.

## Assumptions
- 2026-08-10: The repository name remains `xg-portfolio`, so the asset prefix remains `/xg-portfolio`.

## Questions And Answers
- 2026-08-10: Host directly on GitHub — user requested GitHub Pages hosting.

## Decisions
- 2026-08-10: Keep the default build unchanged and enable static export only with `GITHUB_PAGES=true`.

## Blockers
- 2026-08-10: Vinext nested generated `_next` files under `dist/client/xg-portfolio`, while GitHub Pages already serves the artifact below `/xg-portfolio`. This doubled the repository path and caused CSS and JavaScript requests to return 404.

## Implementation Notes
- 2026-08-10: Added a Pages workflow, repository asset prefix, and repository-path-safe public assets.
- 2026-08-10: Flatten generated `_next` assets to the artifact root before Pages upload.

## Validation
- 2026-08-10: `npm test` — normal build and rendered-page tests pass.
- 2026-08-10: `npm run build:pages` — static `/` export completes with zero skipped routes.
- 2026-08-10: Export inspection — `dist/client/index.html` and required portfolio assets exist with `/xg-portfolio/` generated asset URLs.
- 2026-08-10: Export regression check — generated `_next` files now exist at `dist/client/_next`, matching the Pages artifact path requested by the HTML.

## Review And Feedback

## Reusable Learnings
- 2026-08-10: Repository-hosted static sites need relative public assets or a consistent base-path helper. Classification: project-level.

## Follow-ups
- Add a custom domain only if requested.
