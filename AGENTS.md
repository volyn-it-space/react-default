# react-default: agent guide

The React constructor of App ITKP: a pre-rendered business site (landing page, top bar, footer, not-found page) in
Ukrainian (default) and English, and the package `@wawjs/react-default` (`projects/react-default`) that holds its
SEO helpers, the pre-render step and the guides for coding agents. The React counterpart of `ngx/ngx-default`.

Source: private `CrackerakiUA/react-default`. Public copies, one per organization, are written by
`update-orgs.yml` (`<org>/react-default`, live at `react.<site>`). Live demo of master's look:
`https://react.webart.work`.

Rule order: `../../AGENTS.md` (workspace), `../AGENTS.md` (App ITKP: sections 1 to 3, 12 and 13), then this file.
Plan and progress: `../plans/react-vue.md`, `../roadmap.md`. A site made from the template reads
`node_modules/@wawjs/react-default/AI.md` and its `ai/` guides.

## Kind

A **site** (App ITKP section 1): every indexed route is pre-rendered at build time and hydrated in the browser.
Capacitor is prepared (`capacitor.config.ts`, `webDir: dist/client`); native platforms are added per project.

Stack: React 19, Vite, React Router (data mode), TypeScript `strict`, Tailwind 4 plus SCSS, Vitest,
`@wawjs/react-core`, `@wawjs/react-translate`, `@wawjs/react-prime`, all at exact published versions.

## Layout

```text
src/app/
  app.tsx                     TranslateProvider, MetaProvider, site head, top bar, outlet, footer
  app.routes.tsx              lazy routes with handle.module, prerenderPaths
  app.config.ts               translate config (languages from the environment, both dictionaries bundled)
  feature/company/            company.json typed and normalized; useCompany() gives texts and routeMeta(path)
  layouts/topbar, footer      shell; the language menu is a react-prime Menu (unstyled, Tailwind pass-through)
  pages/landing, not-found
  shared/site-head            author, og:site_name, og:locale, JSON-LD
src/data/company/company.json the company profile, texts per language in "localized"
src/environments/             environment.prod.ts (languages, default language); environment.ts spreads it
src/main.tsx, main.server.tsx browser entry (hydrates) and render(url) for the pre-render step
tools/prerender.mjs           prerenderSite() of @wawjs/react-default/prerender
projects/react-default/       the package (src, ai guides, docs); built with tsc into dist
documentation/                maintainer docs and org overrides (removed from the org copies)
```

Pre-rendering and hydration follow `../react-app/AGENTS.md` ("How pre-rendering works"); the step itself is
`prerenderSite()` in the package, so the template and sites made from it share one implementation. It also sets
`<html lang>` and `data-startup-language` from the environment and writes `llms.txt`.

## Rules

- The package changes through a pull request with a changeset (`.changeset/README.md`); the app and the package
  share one version (`scripts/sync-version.mjs`). Releases: `documentation/package-release-workflow.md`.
- The app uses the **published** `@wawjs/react-default` (exact version), never `projects/` by path, so the org
  copies, which have no `projects/`, build the same way. A package change reaches the app after its release.
- Everything an org copy needs must live under `src/`, `tools/` or the root files that `update-orgs.yml` keeps.
  Org branches hold only overrides (`documentation/org-override-branches.md`).
- Every string through `t()`, Ukrainian in `src/i18n/ua.json` (`i18n.spec.ts` checks it); no em dash anywhere.
- Mobile first: check every change at 375 px and desktop width, light and dark, Ukrainian and English.

## Commands

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm start`            | development server                                            |
| `npm run build`        | client build, server build, pre-render into `dist/client`     |
| `npm run preview`      | serves `dist/client` (workspace launch entry `react-default`) |
| `npm test`             | Vitest: the app and the package                               |
| `npm run typecheck`    | TypeScript                                                    |
| `npm run build:lib`    | builds the package into `projects/react-default/dist`         |
| `npm run format:check` | Prettier                                                      |

## Changes

The first commit went straight to `master`; every later change is a pull request with a Copilot review, CI
watched to the end. The owner merges, also the release pull request. A push to `master` runs "Update Orgs".
