# Deployment and operations

## Production target

- Worker: `shreyash-portfolio`
- Account workers.dev hostname: `ssjagtap2016.workers.dev`
- Production URL: https://shreyash-portfolio.ssjagtap2016.workers.dev/
- Static output: `dist/`
- Worker entry point: `src/worker.ts`
- KV binding: `ACTIVITY_KV` (existing namespace)
- Static asset binding: `ASSETS`

The production site remains on Cloudflare Workers Static Assets. No custom domain or third-party hosting target is configured.

## Release pipeline

`.github/workflows/portfolio-ci.yml` is the only automatic production deploy path:

1. A push to `main` or a pull request runs a full-depth checkout, Git-history size inventory, dependency audit, TypeScript check, Vitest tests, production build, prerender, social-image generation, résumé generation, public-surface checks, JavaScript gzip budget, Lighthouse CI budgets, and Playwright browser tests.
2. Only a successful push to `main` reaches the `cloudflare/wrangler-action@v4` deployment step.
3. A post-deploy HTTP check validates the homepage, the 1200×630 PNG social image, the résumé PDF, and the JSON 404 behavior for unknown API routes.
4. `.github/workflows/portfolio-production-smoke.yml` is manually dispatchable and runs weekly. It deliberately does not race the deployment job on every push.

Pull requests never deploy production. No force-push or history rewrite is part of the release process.

## Required GitHub Actions secret

Create the repository Actions secret `CLOUDFLARE_API_TOKEN` with narrowly scoped permissions to publish the `shreyash-portfolio` Worker and its static assets. The Cloudflare account ID is a non-secret identifier in the workflow.

The CI workflow references the secret and reports a warning rather than silently claiming a deployment when it is absent. Verify the Deploy step and production smoke checks before treating a commit as live.

## Required Worker secret for the contribution calendar

The Worker uses GitHub GraphQL `user(login: ...).contributionsCollection.contributionCalendar`. The GraphQL API requires authentication. The connected Cloudflare Worker currently has no GitHub token secret, so the contribution calendar remains unavailable/partial until a read-only token is configured.

Create a least-privilege GitHub token that can read the account's public profile/contribution data, then set it on the existing Worker:

```bash
npx wrangler secret put GITHUB_TOKEN
```

Paste the token at the hidden prompt. Never put it in source, a workflow YAML literal, build-time variables, a browser bundle, logs, or a commit. The Worker forwards it only to `api.github.com/graphql`; the browser talks only to the same-origin Worker endpoint. Recent public push events remain sourced from the public user Atom feed.

The cached successful activity snapshot is retained for seven days in `ACTIVITY_KV`; freshness remains five minutes. Partial or failed upstream payloads must not overwrite the last successful snapshot.

## Build outputs

The build produces these files in `dist/`:

- `index.html`: prerendered React markup, canonical metadata, and PNG social-preview references
- `og-image.png`: 1200×630 PNG rendered from the source vector design
- `portfolio-screenshot.png`: 1440×1200 production homepage screenshot used by the README
- `Shreyash_Satish_Jagtap_Resume.pdf`: rebuilt résumé without a phone number
- `fonts/`: the two Latin font families required for the interface

Generated font copies are ignored by Git; the package's prebuild script copies them from the locked dependencies. Python requirements are pinned in `requirements.txt`, and the PNG render uses the Playwright Chromium already installed by CI.

## Post-deployment checks

The deploy job checks the real production origin:

```bash
curl --fail --silent --show-error https://shreyash-portfolio.ssjagtap2016.workers.dev/ -o /dev/null
curl --fail --silent --show-error https://shreyash-portfolio.ssjagtap2016.workers.dev/og-image.png -o /dev/null
curl --fail --silent --show-error https://shreyash-portfolio.ssjagtap2016.workers.dev/Shreyash_Satish_Jagtap_Resume.pdf -o /dev/null
```

For the unknown API path, expect HTTP 404 and JSON content type rather than the SPA HTML. The scheduled production browser workflow independently runs the interaction suite against the deployed URL.
