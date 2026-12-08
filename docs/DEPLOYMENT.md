## Verified production state — 8 December 2026

A read-only Cloudflare API inspection on 8 December found the live `shreyash-portfolio` Worker serving deployment `45541e4e-729c-4cea-94e1-a958fd0cfd6c`, version #29 (`47a3bb11-5080-4039-9df9-346c677dd6d0`), created 11 November 2026 at 13:22:54 UTC. No later deployment appeared in its current deployment history.

The successful 1 December main workflow [46598964867](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46598964867) explicitly skipped the Wrangler deploy step because the `CLOUDFLARE_API_TOKEN` GitHub Actions secret was not configured. Its production URL verification step was skipped too. The 7 December production-browser run [47825685838](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/47825685838) recorded 50 passes and 65 failures against the production Worker; the source-level PR suite later passed 115/115. This is a verified deployment gap, not a failure of the current branch's local application suite.

The exact source commit represented by deployed Worker version #29 has not been established. Do not infer or invent that SHA.

No Worker settings, deployments, secrets or production assets were changed during this investigation. The owner must provision the narrowly scoped GitHub Actions secret through repository settings and separately authorize a production deployment from the approved `main` branch. Never add token values to source, documentation, logs or commits. Do not deploy this feature branch.

---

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

The Worker authenticates the GitHub GraphQL `user(login: ...).contributionsCollection.contributionCalendar` query with the server-side `GITHUB_TOKEN` secret. The last repository operational note recorded that this secret was not configured; verify the current Worker secret list in Cloudflare before treating the contribution calendar as live. Without the token, the GraphQL calendar source is unavailable. A valid public Atom feed may still produce a visibly partial push-only response; when neither source nor a last-good cache is available, the endpoint returns an unavailable response.

Create a narrowly scoped GitHub token that can authenticate the GraphQL request, then set it on the existing Worker:

```bash
npx wrangler secret put GITHUB_TOKEN
```

Paste the token at the hidden prompt. Never put it in source, a workflow YAML literal, build-time variables, a browser bundle, logs, or a commit. The Worker forwards it only to `api.github.com/graphql`; the browser talks only to the same-origin Worker endpoint. Recent public push events remain sourced from the public user Atom feed. Do not grant repository access solely for this calendar. GitHub documents that private/internal contributions require the optional `read:user` scope; use it only if the owner wants anonymized private contribution counts and has enabled their profile's **Private contributions** setting. No private repository names or event details are queried or stored. See [GitHub's GraphQL Users reference](https://docs.github.com/en/graphql/reference/users) and [profile contribution visibility settings](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings).

The cached successful activity snapshot is retained for seven days in `ACTIVITY_KV`; freshness remains five minutes. Partial or failed upstream payloads must not overwrite the last successful snapshot. The UI distinguishes a fresh partial response from a stale cached fallback.

## Secure contact form delivery

The contact form posts JSON to the same-origin Worker route `POST /api/contact`. The Worker validates and bounds the payload, checks the same-origin `Origin`, quietly discards the honeypot field, applies a three-submission / 15-minute fixed-window rate limit through the existing `ACTIVITY_KV` namespace, then sends the message through the Resend Email API. The form only reports success after Resend returns a successful message identifier. Provider errors return a generic failure; visitor content, email addresses and phone numbers are never written to logs or KV.

### Required Worker configuration

The public destination is configured as `CONTACT_TO_EMAIL` in `wrangler.jsonc`. The following two values must be configured as Worker secrets after a sender domain has been verified with Resend:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_FROM_EMAIL
```

At each hidden prompt, provide the Resend API key and the exact verified sender address (or display-name form) that Resend authorizes. Do not put either value in source control, chat, build variables or browser code. The destination address is public portfolio contact data; it is not a secret.

The current Cloudflare account inspection on 30 November 2026 found no configured zones/domains, no Email Sending binding, and no contact Worker secrets. Therefore the endpoint intentionally returns HTTP 503 until both secrets are installed and the sender domain has been verified. The existing `mailto:` link remains available as the fallback. Do not claim that website submissions are being delivered before provider setup and a real delivery test pass.

### Abuse control and data handling

- Name: 2–100 characters; email: valid address, maximum 254 characters; phone: optional, maximum 40 characters; message: 10–5,000 characters. The JSON request body is limited to 16 KiB.
- The honeypot is ignored without a provider request. Cross-origin requests are rejected.
- The fixed-window limit is three valid attempts per 15 minutes per Cloudflare-provided client IP. KV stores only an HMAC-SHA-256 digest key (keyed with the server-side Resend API key) and a window counter; it does not store the original IP or submitted fields. Rotating the provider key naturally resets the active rate-limit buckets.
- KV is eventually consistent and its read/modify/write sequence is not atomic. Treat this as best-effort abuse reduction, not a globally strict quota. If KV is unavailable, the Worker fails closed with HTTP 503.
- Email content is sent to the configured destination through Resend. The portfolio Worker does not retain message bodies or sender contact details. Resend processes the email as the delivery provider and applies its own service retention/processing terms; the site should not promise that the provider stores no message data.
- Provider failures and timeouts return HTTP 502 with a generic status. Logs contain only a provider status or coarse network/timeout classification, never message content or personal fields.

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
