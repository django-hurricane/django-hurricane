# Django Hurricane Documentation

Docs site for [Django Hurricane](https://django-hurricane.io), built with [Docus](https://docus.dev/) (Nuxt 4, Nuxt Content, Nuxt UI) and Mermaid via `@barzhsieh/nuxt-content-mermaid`.

Live site: https://django-hurricane.io

## Local development

**Prerequisites:** Node.js 22+ (matches CI), npm 9+.

```bash
cd docs
npm ci
npm run dev
```

Open http://localhost:3000. Edits under `content/` and `app/` hot-reload.

Useful scripts:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run generate` | Static build for GitHub Pages (`.output/public`) |
| `npm run preview` | Preview a production build |
| `npm run lint` | ESLint |

## Content layout

Markdown lives in `content/`. Number prefixes set sidebar order and are stripped from URLs.

```text
content/
├── index.md                 # Landing page (/)
├── 1.guides/                # Tutorials and how-tos
├── 2.configuration/         # Settings reference
├── 3.concepts/              # Architecture concepts
├── 4.performance/           # Benchmarks and scaling notes
├── 5.roadmap/               # Feature roadmap
├── data-privacy.md
└── legal-notice.md
```

App customizations (header, landing components, OG template) live under `app/`.

## Mermaid

Use fenced Mermaid blocks in Markdown:

````markdown
```mermaid
sequenceDiagram
Kubelet->>Hurricane: GET /ready
Hurricane-->>Kubelet: 200 OK
```
````

Light/dark themes are configured in `nuxt.config.ts` (`contentMermaid`).

## Static build (GitHub Pages)

```bash
cd docs
npm run generate
```

Output: `docs/.output/public`. Preview with `npm run preview` or any static file server on that folder.

## CI deploy

Deployment is handled by [`.github/workflows/docs.yml`](../.github/workflows/docs.yml): on push to `main` (and `workflow_dispatch`) it runs `npm ci` + `npm run generate` in `docs/`, then publishes `.output/public` to GitHub Pages.
