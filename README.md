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

The default development command builds the static application and starts the Cloudflare Worker locally. For Vite hot reload, use `npm run dev:ui`.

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

Project descriptions and localized content live in `src/data` and `src/i18n/locales`. The Worker API is in `src/worker.ts`; deployment configuration is in `wrangler.jsonc`. See [deployment notes](docs/DEPLOYMENT.md) for the release workflow and required secrets. Before continuing portfolio work, read the [portfolio project handoff](docs/PORTFOLIO_HANDOFF.md) for implementation history, user requirements, current known gaps, blockers and next-agent instructions, together with the [design specification](docs/DESIGN.md) for the approved information architecture, themes, semantic tokens, interaction and accessibility requirements.

## Licence

MIT. See [LICENSE](LICENSE).
