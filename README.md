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

The default development command builds the static application and starts the Cloudflare Worker locally. For Vite hot reload, use `npm run dev:ui`; it proxies `/api` to port 8787, so run `npx wrangler dev --port 8787` alongside it when you need the GitHub activity or contact endpoints. Without the Worker, those API calls return a 500 and the activity panel shows its unavailable state.

For the GitHub activity and contact APIs, copy `.dev.vars.example` to `.dev.vars` and fill in the secrets locally; `.dev.vars` is gitignored. Without `GITHUB_TOKEN`, the Worker falls back to public Atom events and returns 502 when neither upstream data nor cache is available — the panel shows its unavailable state rather than fabricated data.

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
