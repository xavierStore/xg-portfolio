# Project Agent Notes

## Stable Context
- The portfolio is a single-page React site built with vinext.
- GitHub Pages publishes at `/xg-portfolio/`; the regular build remains root-host compatible.

## Engineering Conventions
- Keep public asset references relative so they work at both root and repository paths.

## Important Decisions
- 2026-08-10: Use vinext static export only for the GitHub Pages build. Source: [GitHub Pages hosting](features/github-pages-hosting.md).
- 2026-08-10: Use one continuous vertical Work story with projects, engineering problems, and AI workflow chapters. Source: [Work showcase expansion](features/work-showcase-expansion.md).

## Recurring Blockers And Pitfalls
- Repository Pages require the `/xg-portfolio` asset prefix. Source: [GitHub Pages hosting](features/github-pages-hosting.md).
- Vinext includes the asset prefix in its static output directory; flatten `_next` before uploading the Pages artifact. Source: [GitHub Pages hosting](features/github-pages-hosting.md).
- GitHub Pages and Sites need different build variants. Always run the normal root build immediately before packaging Sites so hosted assets do not keep the `/xg-portfolio` prefix.

## Feature Notes Index
- [GitHub Pages hosting](features/github-pages-hosting.md): Static export and automatic Pages deployment.
- [Project phone 3D](features/project-phone-3d.md): One restrained Three.js phone for the project showcase.
- [Work showcase expansion](features/work-showcase-expansion.md): Six projects, engineering problem stories, and an owned AI development workflow.

## Approved Reusable Learnings

## Open Project Questions
