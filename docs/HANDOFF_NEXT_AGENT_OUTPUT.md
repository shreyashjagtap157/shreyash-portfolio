# Portfolio handoff for the next agent

Repository: `shreyashjagtap157/shreyash-portfolio` (React 19, Vite 6, TypeScript, Cloudflare Worker with static assets).
Read first: `docs/PORTFOLIO_HANDOFF.md` (full history and rules), `docs/DESIGN.md` (design specification), then this file.

## Owner requirements (from the latest conversation)
- Fully modernised, state-of-the-art front end: semantic design tokens, highly interactive, rich and purposeful animation on every component. Quality and quantity both matter, but every animation must respect Auto / Reduced / Full motion.
- "Space, military and enterprise grade": strict CSP, no trackers, validated inputs, tested, evidence-first claims.
- Structure and architecture first. The owner will supply the content later from a document describing his profile (education, work, projects, how he works and tests, motivation). Do not invent content.
- Reference portfolio for structure only: https://parthghayal.com/ (do not copy text, metrics or personal story).
- The first HTML design preview was rejected as "tacky and bland". Do not reuse it. Use the live repo implementation (themes, density, preferences, reader modes) as the reference.

## Done so far
- Per-system System Explorer (`src/data/systems.ts`, `HeroExplorer.tsx`): domain tabs (Languages, Agents, Platforms) with system chips; each system has its own component set (Omni 6, AetherOS 4, NexusAgent 5, Kilo 4, Helios 5, UEP 6).
- Shared `Timeline` component for experience and education, with a scroll-drawn line (`src/motion/useReveal.ts`, `src/styles/components.css`).
- Education timeline beside the four Anthropic Academy courses (`src/data/credentials.ts`). CDAC PG-DAC (2024) exists but is hidden (`visible: false`) until the owner confirms the institution and qualification wording.
- Reserved Research and publications section (`src/data/publications.ts`, `Publications.tsx`, `src/i18n/publicationLabels.ts`). It renders nothing until valid entries exist; `validatePublication` enforces evidence per status.
- Motion tokens (`--mo`, `--d1..3`) in `components.css`; the `js` class is set in `public/theme-init.js`.
- Fixes: Education added to the default Balanced layout; `tools/check-public-surface.mjs` now reads the hero heading from `en.json`.
- Tests: `src/data/data.test.ts` (unit) and `tests/explorer-education.spec.ts` (e2e). Unit tests, typecheck, build, prerender and the bundle budget passed. The Playwright tests were not run (no browser could be installed in the sandbox).

## Still to do (owner feedback, in priority order)
1. Project cards: smaller, with a custom visual per project derived from its description (Omni pipeline, Nexus agent graph and blackboard, Kilo staged handoffs, Helios trusted-core and untrusted-perception boundary, UEP tenant/role matrix). Replace the generic `ProjectVisual` symbol. Keep maturity badges.
2. Work experience: a data-driven timeline with room for more roles. The owner will supply details. Employer and start date of the 2023 trainee role are unconfirmed.
3. "How I build" and decision-making: replace the single-line animation with a detailed, tabbed Specify / Build / Verify / Report loop, including what leaves each stage and the loop-back on failed verification. Content to come from the owner's profile document.
4. GitHub contributions: present the activity graph properly (scope note, recent pushes, repository context). The graph currently scrapes the GitHub profile page; consider the GraphQL API with a read-only secret and a longer stale cache.
5. Contact: redesign (copy-email button, availability, profile links, Worker `/api/contact` with validation, honeypot and KV rate limit; return 503 when the provider secret is absent, never a fake success). No phone number anywhere.
6. Header and footer: slim header with Preferences (theme, density, presentation mode, language, motion); footer with identity, links, last updated, source link and the console link.
7. Modernisation pass: semantic token tiers (foundation, semantic, component), container queries, fluid type, `svh`, safe-area insets, pointer-aware hover, view transitions, scroll-linked effects as progressive enhancement, tilt and spotlight on cards, count-up stats, animated illustrations paused when off-screen.
8. Presentation modes: Balanced, Engineering, Researcher, and Personal (show Personal only when approved content exists).
9. Replace the hard-coded e2e assumptions where layout changes; add visual regression screenshots for 2 themes by 3 densities, and an axe contrast check.

## Rules that must not be broken
- Do not publish unverified claims, metrics, dates, employers, DOIs, venues or co-authors. Mark pending items instead.
- Keep maturity statements honest (Specification, Prototype, Alpha, In progress). Never present specification-only work as implemented.
- Pending confirmation: hero stats (70+ endpoints, 14 repositories, 567 rules / 44 domains), CDAC PG-DAC wording, the 2023 trainee employer and dates, HackerRank and Rootcode profile URLs.
- Do not store or print secrets. Do not force-push. Do not weaken the CSP (`public/_headers`).
- New interface strings need all five locales (en, de, fr, hi, mr); `src/i18n/locales.test.ts` enforces key parity. Long-form case-study content may stay English-only.
- Bundle budget: initial route gzip under 150 KB (currently about 96 KB).

## Commands
`npm ci`, `npx tsc --noEmit`, `npx vitest run`, `npx vite build`, `node tools/prerender.mjs`, `node tools/check-bundle-size.mjs`. The full `npm run build` also needs Python (reportlab, pypdf) and a Playwright Chromium for the OG image and screenshots.

## Environment notes
- The sandbox used so far has no GitHub credentials; pushes need the GitHub connector with write access. The connector returned 403 on branch creation, so check its permissions before relying on it.
- Deployment: see `docs/DEPLOYMENT.md`. The README states the Cloudflare Workers Builds trigger can be unreliable.


## Current remote PR / security gate update (7 December 2026)
The copy audit is on remote branch `fix/public-copy-audit`, draft PR #33. It is isolated from the owner's local checkout and does not alter `main`. PR CI installed dependencies successfully, then failed the mandatory dependency audit before typecheck, unit tests, build, Lighthouse or browser tests could run. The audit reports three HIGH findings from `wrangler@4.158.0` -> `miniflare@5.20261104.0-beta` -> `ws@8.21.0`; the GHSA-37g9-w4hg-h9qr fix is `ws@8.23.0` or later. Cloudflare Miniflare has a release with `ws@8.23.1`, and Wrangler 4.171.1 uses Miniflare 5.20261203.0-beta. Current `package.json` already allows Wrangler `^4.0.0`; update the lockfile in a separate, verifiable dependency-security change, then rerun the complete CI. Do not disable the security gate. The historic `work/portfolio-dependency-audit` branch doesn't contain a committed lockfile fix.
The production-browser scheduled run on 7 December 2026 also failed against the deployed Worker. The deployed-asset revision is not yet reconciled with current `main`; keep deployment blocked.

The complete bundle review found 34 remote branch heads: 19 tips are ancestors of `main`; 15 tips diverge. All divergent histories were classified against their corresponding PRs. PRs already merged by squash are intentionally not cherry-picked; PR #30 remains open; old reader-view PR #20 is superseded by #21; PR #29 was closed unmerged with two P1 findings; the dependency-audit experiment is not a reusable lockfile patch. The foundation verification and redesign branches share the same tip.
