# Shreyash Satish Jagtap — Portfolio

![Portfolio homepage screenshot](https://shreyash-portfolio.ssjagtap2016.workers.dev/portfolio-screenshot.png)

**Live portfolio:** https://shreyash-portfolio.ssjagtap2016.workers.dev/

A research-led engineering portfolio covering backend development, programming languages and compilers, systems architecture, symbolic computing, agent platforms, and web products. Project maturity is stated explicitly: research, specification, prototype, alpha, candidate, and production qualification are not treated as interchangeable.

## Stack

- React 19, TypeScript, and Vite
- Cloudflare Workers Static Assets and Workers KV
- Vitest and Playwright
- GitHub Actions for verification and production deployment

## Local development

Requires Node.js 22 or newer, Python 3, and a Chromium browser for prerendering and image generation.

```bash
npm ci
python3 -m pip install -r requirements.txt
npx playwright install chromium
npm run dev
```

On Windows, if `python3` is not on `PATH`, use `py -3 -m pip install -r requirements.txt`. The build resolves `python3`, `python` or `py -3` automatically.

The default development command builds the static application and starts the Cloudflare Worker locally. Its `predev` hook creates a gitignored `.env` from the committed `.env.example` if one does not exist; fill in your real values there. You can also run `npm run env:init` at any time to create it. `wrangler dev` loads `.env` via `--env-file`, so the Worker sees the same secrets locally that it will see in production.

For Vite hot reload, use `npm run dev:ui`; it proxies `/api` to port 8787, so keep `npm run dev` (or `npx wrangler dev --port 8787 --env-file .env`) running alongside it when you need the GitHub activity or contact endpoints. Without the Worker, those API calls return a 500 and the activity panel shows its unavailable state.

### Secret keys

All secret keys are listed in `.env.example` and live in the gitignored `.env` for local development:

| Key | Used by | Purpose |
|---|---|---|
| `GITHUB_TOKEN` | Worker | Contribution calendar via GitHub GraphQL. Without it, only public push events are shown; if neither source nor cache is available, the panel reports unavailable rather than fabricating data. |
| `RESEND_API_KEY` | Worker | Contact-form delivery through Resend. |
| `CONTACT_FROM_EMAIL` | Worker | Verified Resend sender address. |
| `CLOUDFLARE_API_TOKEN` | GitHub Actions only | Deployment. Set it as a repository Actions secret in GitHub Settings; it is never read by the Worker or local dev, and must never be placed in `.env` or source control. |

For production, the three Worker secrets are configured with `npx wrangler secret put <KEY>` (see [deployment notes](docs/DEPLOYMENT.md)). Never commit real values.

## Verification

```bash
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
npm run test:e2e:production
npm run test:lighthouse
```

`npm run build` also prerenders the homepage and enforces the 150 KiB compressed JavaScript budget for the initial route. CI checks the repository history for oversized objects, runs the unit and browser suites, applies Lighthouse budgets, and deploys the verified `main` build to Cloudflare.

## Architecture

The React application is statically built and prerendered for useful HTML before JavaScript runs. The client hydrates that markup, loads non-English dictionaries and secondary views on demand, and keeps preferences in browser storage. A same-origin Cloudflare Worker endpoint provides normalized GitHub activity, with KV retention and stale-data handling. The Worker also serves the static assets and applies API response security headers.

Project descriptions and localized content live in `src/data` and `src/i18n/locales`. The Worker API is in `src/worker.ts`; deployment configuration is in `wrangler.jsonc`. See [deployment notes](docs/DEPLOYMENT.md) for the release workflow and required secrets. Before continuing portfolio work, start with the [local continuation handoff](docs/LOCAL_CONTINUATION.md) and [ordered next steps](docs/NEXT_STEPS.md). Use the [documentation index](docs/README.md) to navigate the reconciled status, implementation/fix report, historical handoffs and deployment evidence. The [portfolio project handoff](docs/PORTFOLIO_HANDOFF.md) retains earlier project requirements/history, and the [design specification](docs/DESIGN.md) remains the approved baseline for information architecture, themes, semantic tokens, interaction and accessibility.

## Licence

MIT. See [LICENSE](LICENSE).
