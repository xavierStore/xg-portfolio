# Project Agent Notes

## Stable Context
- The portfolio is a single-page React site built with vinext.
- GitHub Pages publishes at `/xg-portfolio/`; the regular build remains root-host compatible.

## Engineering Conventions
- Keep public asset references relative so they work at both root and repository paths.

## Important Decisions
- 2026-08-10: Use vinext static export only for the GitHub Pages build. Source: [GitHub Pages hosting](features/github-pages-hosting.md).

## Recurring Blockers And Pitfalls
- Repository Pages require the `/xg-portfolio` asset prefix. Source: [GitHub Pages hosting](features/github-pages-hosting.md).
- Vinext includes the asset prefix in its static output directory; flatten `_next` before uploading the Pages artifact. Source: [GitHub Pages hosting](features/github-pages-hosting.md).

## Feature Notes Index
- [GitHub Pages hosting](features/github-pages-hosting.md): Static export and automatic Pages deployment.

## Approved Reusable Learnings

## Open Project Questions
