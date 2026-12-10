# opensource.khulnasoft.com

The `opensource.khulnasoft.com` web site shares information about KhulnaSoft's
open source projects and opportunities to get involved.

The site is built with Next.js (App Router) and TypeScript, styled with
GitHub Primer CSS/SCSS. Most content is static; interactive widgets on the
"Get involved" and "Contributions" pages are powered by small API routes that
query the GitHub API for the [khulnasoft](https://github.com/khulnasoft) org.

Project showcase content lives in `_projects/*.md` files (YAML frontmatter +
optional body), loaded at build time by `src/app/projects/data.ts`.

The primary site navigation is:

- Homepage overview
- Get involved (`/collaborate`)
- Projects (`/projects`, `/projects/explore`)
- Contributions (`/contributions`)
- Code of Conduct (`/codeofconduct`)
- Thank you (`/thanks`)

This codebase is adapted from [khulnasoft/opensource.khulnasoft.com](https://github.com/khulnasoft/opensource.khulnasoft.com) (MIT licensed).

# Configuration

| Variable                | Purpose                                                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `GITHUB_TOKEN`          | Optional GitHub personal access token used by the `/api/*` routes. Without it, requests are unauthenticated (60 req/hour per IP rate limit). |
| `NEXT_ENABLE_TELEMETRY` | Set to `1` to render telemetry components (disabled by default).                                                                             |
| `PORT` / `HOSTNAME`     | Standard Next.js server settings for the standalone build.                                                                                   |

# Development

Use Node.js 24 LTS and npm 11.

```sh
npm ci
npm run dev
```

Keep `package-lock.json`: it pins the dependency versions and integrity hashes
for reproducible installs.

### Production

```sh
npm run build
npm start
```

The production build uses Next.js `output: 'standalone'`. The included
`Dockerfile` builds and runs the standalone server with Node.js.

### Accessibility checks

```sh
npm run a11y:install
npm run a11y
```

The accessibility check builds the site, serves it locally, and runs axe-based
checks in Chromium against the main routes.

# Contributing

This project has adopted the [KhulnaSoft Open Source Code of Conduct](https://opensource.khulnasoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.khulnasoft.com/codeofconduct/faq/) or
contact [opensource@khulnasoft.com](mailto:opensource@khulnasoft.com) with any additional questions or comments.

Please open an issue to discuss changes before submitting a pull request.

# Trademarks

This project may contain trademarks or logos for projects, products, or services.
Use of third-party trademarks or logos is subject to those third-party's policies.
