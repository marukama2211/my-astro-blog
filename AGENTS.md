# Agent Operating Guide

## Project

This repository is the Astro static portfolio and publishing site `marukama`, published at `https://marukama2211.github.io/my-astro-blog/`. The site is Japanese-first and uses Astro, strict TypeScript, Content Collections, Markdown/MDX, and GitHub Pages. Keep the existing editorial voice and verified personal facts; do not invent biography, credentials, clients, or project outcomes.

## Branch and server protocol

- Before implementation, update `main` from `origin/main`, then create and work on `ai-work`. Never edit files on `main`.
- While working on `ai-work`, keep the Astro development server running in the background. Stop the server before leaving `ai-work` or ending the task. Do not interfere with it during work.
- Add a specific `TODO: ...` code comment at any intentionally unfinished implementation or handoff point. Do not use TODOs as a substitute for completing requested work.
- Create `HANDOVER.md` only when the user requests a handover. Archive an inherited handover to `docs/archive/` after its requirements are resolved.
- Complete code changes on a branch and open a pull request targeting `main`; never merge it unless asked.

## Editorial style

- Write Japanese site copy in a calm, practical, and concise style. Use natural, clearly structured sentences and keep sentence endings consistent.
- Describe verifiable facts: technologies, requirements, implemented behavior, and relevant figures. Avoid abstract self-promotion, slogans, translated phrasing, excessive sentence fragments, inverted word order, and exclamation marks.
- Do not use poetic or promotional phrases such as 「デジタル体験」「情熱を注ぐ」「架け橋」「境界を超える」. Do not divide short phrases with punctuation for emphasis.
- Avoid deliberately opening Japanese words into hiragana. Use kanji when it is natural, including 「作る」「物」「事」 where appropriate; rephrase when a kanji form would sound unnatural.
- Keep personal statements grounded in facts already present in the repository. Do not invent biography, credentials, clients, or project outcomes.
- Write `README.md` in Japanese and use the plain style (常体) consistently. Keep this guide in English.

## Architecture

- `src/content.config.ts` defines the validated `blog` and `works` collections. Keep their schemas aligned with frontmatter and update the Japanese README when the writing workflow changes.
- `src/content/blog/` and `src/content/works/` hold Markdown/MDX content. Use `src/lib/content.ts` for shared collection filtering and ordering.
- `src/pages/` owns static routes and dynamic detail routes. The site is statically generated and must not require a server at runtime.
- `src/components/` contains reusable Astro UI; `src/layouts/` may contain focused content layouts. `src/styles/global.css` owns design tokens and global primitives.
- Site identity and public origin live in `src/consts.ts`; Astro's origin and `/my-astro-blog` project-page base are configured in `astro.config.mjs`. Use `src/lib/urls.ts` for every internal path and absolute canonical/structured-data URL; never hardcode root-relative route or asset paths in rendered HTML or browser scripts.
- Keep client JavaScript progressive and minimal. Use semantic HTML, labels, accessible names, visible keyboard focus, and reduced-motion support.

## Content and design system

- Blog frontmatter requires `title`, `description`, and `publishedAt`; `draft` defaults to false, while `category`, `tags`, and `featured` have safe defaults. Drafts must not enter production pages, RSS, or search.
- Work frontmatter requires `title`, `description`, `category`, `period`, `role`, and `publishedAt`; stack, feature, cover, and external links are optional as defined by the schema.
- Preserve the dark charcoal foundation, ivory text, gold (`#C9A86A`) primary accent, and pale-blue metadata accent. Use CSS custom properties from `global.css` rather than component-specific hardcoded colors.
- Maintain the 1120px listing and 720px article measure, 4px spacing scale, subtle borders, sharp small radii, responsive layouts, and `:focus-visible` gold outlines.
- External links opened in a new tab must include `rel="noopener noreferrer"`. Never introduce trackers or unnecessary client frameworks.

## Quality gates

Before handing off implementation work, run:

```sh
npm run check
npm run build
```

Also verify the relevant pages at narrow (375px) and desktop (1440px) widths when browser tooling is available. Inspect browser console errors, route output, metadata/canonical/OGP/JSON-LD, RSS, sitemap, and 404 behavior for changes that affect them. Fix issues caused by the change before opening the PR. Do not claim checks that were not run.

## Documentation and dependencies

- Keep `README.md` in Japanese for maintainers and authors; keep this guide in English for coding agents.
- Add dependencies only when required by the implementation, prefer existing Astro facilities, and remove unused packages introduced during the task.
- Do not commit generated `dist/`, credentials, environment files, or secrets.
