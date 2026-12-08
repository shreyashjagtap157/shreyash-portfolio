> **Current operational pointer — 8 December 2026:** this historical handoff is superseded for branch/CI/deployment status by [docs/LOCAL_CONTINUATION.md](LOCAL_CONTINUATION.md), the ordered [docs/NEXT_STEPS.md](NEXT_STEPS.md), and the implementation report [docs/IMPLEMENTATION_AND_FIXES_2026-12-08.md](IMPLEMENTATION_AND_FIXES_2026-12-08.md). Current remote branch: `fix/public-copy-audit`, PR #33 open/draft, base `main` at `0105e6ebcfc8886ea996b9b23cd0dad03656a6d2`, last recorded head `96eb2af0d8d9d05603b7820a8b365eb3e8b8210a`, 14 commits ahead / 0 behind. Latest validation: [CI 47988003304](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/47988003304) passed (0 npm vulnerabilities, 73 unit tests, build, Lighthouse, 115 Playwright tests). Production is behind because the 1 December main CI skipped deploy when `CLOUDFLARE_API_TOKEN` was missing; see [DEPLOYMENT.md](DEPLOYMENT.md). The body below is retained as a historical record and must be reconciled against live source before use.

---

# Portfolio Foundation — Next-Agent Handoff

**Repository:** https://github.com/shreyashjagtap157/shreyash-portfolio  
**Base:** main at 4991405aae3ac50b1903ec8d042beec71a08ad1c (29 November 2026)  
**Work branch:** redesign/foundation  
**Scope:** Per-system hero explorer, reusable experience/education timeline, education/course records, reserved research-publication structure, reveal/motion tokens and localized public-surface assertion.

## Read first

1. docs/PORTFOLIO_HANDOFF.md — canonical project history, owner requirements, previous verification and execution backlog.
2. docs/DESIGN.md — approved visual, architecture, accessibility and interaction requirements.
3. README.md — stack, commands, build architecture and deployment.
4. This file — foundation changes and next gates.

This handoff supplements the canonical documents; it does not replace them. Reconcile live main, branch commits, GitHub Actions and production state before further implementation.

## Owner and content requirements

- Professional identity: **Shreyash Satish Jagtap**. The handle shocked_warrior is a gaming identity, not the professional portfolio name.
- The portfolio must serve technical hiring managers, recruiters and general visitors. Reader modes affect content order and emphasis, never facts, project maturity or source links.
- Present research, architecture, implementation, verification and project maturity separately. A specification, prototype, alpha and production-qualified product are not interchangeable.
- The owner wants a distinctive modern semantic design system, purposeful interaction and animation, and concrete quality controls. Translate “space/military/enterprise grade” into measurable engineering properties; do not claim certification or compliance without independent evidence.
- Preserve the existing four themes, density controls, reader modes, five locales, accessibility behavior, strict CSP, no-tracker requirement, privacy safeguards and initial-route gzip budget under 150 KiB.
- Use parthghayal.com only as an information-architecture reference. Never copy another person's biography, metrics, text, projects or personal story.
- Previous generated HTML and image concepts were rejected. Do not reuse or imitate them; use the live portfolio and approved design specification as the design baseline.
- Never publish a phone number, home address, government identifier, family detail, credential or secret.

A separate private Master Personal & Professional Context Dossier exists in the owner's Notion workspace and was supplied as a private context artifact in the prior conversation. It is not committed to this public repository. Use it only if the owner makes it available to the receiving agent; do not copy private personal context wholesale into public content.

## Known content boundaries to preserve

- The current locale copy identifies B.E. Computer Science at Pune Institute of Computer Technology (PICT), 2018–2022, CGPA 8.73. Reconcile against the résumé before changing.
- CDAC PG-DAC completed in 2024, but exact institute/centre and qualification wording remain unpublished pending résumé confirmation.
- Chordz Technologies internship is recorded as December 2024–March 2026. The current copy reports 70+ REST endpoints, including 30+ for OldAgeHome; exact scope and attribution remain a confirmation item in docs/PORTFOLIO_HANDOFF.md.
- Puneri Pattern is recorded from July 2026 to present; verify current title and responsibilities against the résumé.
- The 2023 Software Development Trainee role has no confirmed public employer or start date. Existing copy records Python configuration-management automation for server/mesh and a move to Ansible; do not invent the missing details.
- Four Anthropic Academy course titles exist in the locale content. Do not turn course names into formal certification claims without completion evidence.
- Omni's current registry inventory was checked at 567 rules across 44 domains. Its 23 November README records passed Windows, Linux and macOS CI pipelines and passed Rust tests, strict Clippy, Cargo Audit and CodeQL, but its tracked implementation inventory was incomplete (22 Verified / 2 Partial / 1 Accepted / 1 Blocked). This does not establish full compiler or product qualification.
- Helios is concept/specification-only; its foundation-model perception boundary is untrusted and has no runtime implementation.
- AetherOS has a successful RISC-V64 QEMU boot-marker milestone and separate reference/CTS evidence. This does not qualify the complete desktop/multi-profile OS or physical hardware.
- UEP is 0.15.0.0-SNAPSHOT and not production-qualified. Its 28 November README records 7/7 GitHub CI jobs passing; target-workstation and production service qualification remain separate.
- NexusAgent is an unreleased 0.3.0-alpha.5 prerelease. The Kilo fork's M2 and M3 qualification states must not be attributed to upstream Kilo Code.
- Do not promote unconfirmed hero metrics, availability, target roles, HackerRank/Rootcode links, publications or research venues.

## Foundation changes

1. **Per-system explorer:** the hero explorer now selects Languages, Agents or Platforms, then a system, then a system-specific node/readout. System content is fixed repository-backed data, not a live runtime dashboard.
2. **Evidence-aware maps:** Omni, NexusAgent, the Kilo fork, Helios, UEP and AetherOS have separate node sets. AetherOS is categorized under Platforms, not Languages. Omni's summary reflects the newer 23 November repository baseline rather than stale aggregate-failure text. The unconfirmed 70+ endpoint count is deliberately not repeated as a separate hero-explorer metric.
3. **Education and courses:** experience and education use a reusable timeline. PICT remains visible. CDAC stays unpublished until exact wording is confirmed. Four Anthropic Academy course names appear separately from formal qualification claims.
4. **Research/publications:** a typed record and validation model supports draft, review, preprint, accepted and published records. The data set is empty, so no research section is rendered. Never add fabricated title, author, DOI, venue, date or acceptance.
5. **Motion/reveal foundation:** a reusable IntersectionObserver hook and shared motion tokens provide staggered explorer/timeline transitions. Content remains available without JavaScript.
6. **Build assertion:** public-surface verification now reads the approved English hero heading from src/i18n/locales/en.json, not the stale hard-coded heading.

## Priority gates for continuation

### P0 — Verification and CI

- Run typecheck and unit tests against the branch.
- Run the full production build; confirm the public-surface check no longer expects the obsolete hero phrase.
- Run the browser suite, including the new explorer/education/publication tests.
- Verify all five locale key sets remain aligned.
- Verify the first-route gzip budget remains below 150 KiB.
- Inspect commit-specific GitHub Actions logs; a local pass or a commit is not a substitute for CI.
- The prior execution environment could not resolve github.com for a local clone; do not claim local build/test results unless actually run. Use CI as validation if the checkout environment remains unavailable.

### P1 — Selected work and project visuals

- Reduce project-card footprint and add project-specific semantic diagrams for Omni, NexusAgent, the Kilo fork, Helios and UEP.
- Preserve maturity labels on every density mode.
- Extend existing ProjectDetail/routing rather than replacing it. Keep project, repository, demo and documentation links as separate interactive targets.

### P2 — Experience and engineering method

- Keep experience data-driven and reverse chronological; do not invent the 2023 trainee employer/start date.
- Present Specify → Build → Verify → Report as a continuous feedback loop with inputs, outputs, artifacts, failure/loop-back paths and links to real evidence.
- Keep education, courses and formal certifications distinct. Add CDAC only after confirmation.

### P3 — GitHub activity and contact

- Improve the contribution view with clear scope notes and repository context. Any GraphQL integration must remain read-only and use a longer stale cache.
- Implement contact through a Worker endpoint with validated input, honeypot, KV rate limiting and truthful failure behavior. Return 503 when the delivery provider secret is absent; never display fake success.
- Never publish the phone number.

### P4 — System-wide modernization

- Complete semantic token tiers, container queries, fluid type, svh, safe-area insets, pointer-aware hover and progressive view/scroll effects.
- Pause off-screen decorative motion and enforce Auto / Reduced / Full across all components. Test reduced-motion behavior rather than assuming a zero-duration token removes every animation object.
- Add visual regression across 2 themes × 3 densities plus axe/contrast checks. Preserve keyboard, touch, screen-reader, responsive and localization coverage.
- Preserve strict CSP in public/_headers, avoid trackers and unnecessary dependencies, and do not weaken the bundle budget.

## Commands

- npm ci
- npx tsc --noEmit
- npx vitest run
- npx vite build
- node tools/prerender.mjs
- node tools/check-bundle-size.mjs

The full npm run build also requires Python packages for résumé generation and Chromium for Open Graph/screenshot generation. Do not delete or overwrite user files to create a test environment.

## Branch and merge rules

- Preserve Git history; never force-push or rewrite history.
- Review the complete branch diff before opening/merging the PR.
- Merge only after the required checks pass and the current production state is understood.
- After merge, separately verify main CI, deployment, and production smoke checks.
- Update docs/PORTFOLIO_HANDOFF.md and docs/DESIGN.md when implementation or approved decisions materially change; update this handoff with exact verification evidence and remaining work.

## Update: browser-test repair (after PR #28)
- Main's browser tests were red before and after PR #28. Eight tests still drove the removed Theme/Density/Language toolbar dropdowns (they now live in the Preferences panel) or read the mobile nav while the menu was closed. They were updated.
- Real bug fixed: `ProjectDetail` aligned the detail card against a `.toolbar` element that no longer exists, so the card could sit under the sticky `.site-header`. It now aligns 16px below `.site-header` and re-aligns while layout settles.
- Hero spacing was tightened on wide desktops; the first-viewport test now checks that Experience starts within 1.2 viewport heights (the hero carries a proof strip and the explorer).
- Reader-controls test: tapping outside closes Preferences, so the test reopens it before reading the controls.
- Result with Chromium locally: typecheck, 59 unit tests, build, bundle budget (about 97 KB gzip of 150 KB) and all 101 Playwright tests pass.
- Recommended repository setting (needs admin): require the `verify` check on `main` so a red run cannot be merged.


## Update: project artwork and compact cards merged to main (2026-11-30, later session)

- Pushed directly to `main` at the owner's request (no long-lived branch): bespoke per-project artwork (`src/components/ProjectArt.tsx`), its integration in `ProjectVisual`, compact project cards (clamped summaries, capped tag rows with a +N chip), in-view-gated artwork animation using the shared motion tokens, and `tests/project-cards.spec.ts`.
- Commits: bespoke artwork, compact cards, project-card test coverage, a documentation audit, and the assertion fix. Note: an earlier PR #29 for the same milestone was closed because the milestone content landed on main; branch `redesign/project-art` is redundant and can be deleted.
- **CI evidence:** Portfolio CI run #294 on commit `e5ec405` (main) completed successfully: typecheck, unit tests, production build, prerender, public-surface check, bundle budget, browser tests. Runs #290-#293 were cancelled or failed before the stale `project-diagram` assertion was updated to expect six bespoke diagrams and eight generic maps.
- Maturity boundaries respected in the artwork: Omni codegen and the Kilo review stage are dashed (unqualified); Helios is drawn as spec-only (untrusted perception outside a trusted boundary); AetherOS shows only the QEMU boot-marker milestone; UEP remains pre-production.
- **CI evidence:** run #294 on `e5ec405` and run #295 on `6eb642d` both passed the type check, unit tests, production build, Lighthouse CI budgets and browser tests. The earlier statement that the #294 Lighthouse budget was unverified was incorrect; the step completed successfully.
- **Production acceptance remains open:** in both #294 and #295 the Cloudflare deployment step and production smoke-check step were skipped because `CLOUDFLARE_API_TOKEN` was absent. The workflow's missing-secret warning passed. Do not interpret green verification as a deployed release.
- **Visual acceptance remains open:** the bespoke artwork uses semantic theme tokens and has reduced-motion coverage, but no human review across all four themes, densities and key viewport sizes has been recorded.
- **Integration protection remains open:** the last inspected `main` branch response reported `protected: false` and no required status checks. An administrator must configure `verify` as a required check; the available connector cannot change branch protection.

## Update: Specify → Build → Verify → Report methodology (2026-11-30)

- Implemented directly on `main` in small commits:
  - `fe02550` — localized the four-stage methodology content and its outputs, acceptance gates, limitations and feedback loop across English, German, French, Hindi and Marathi.
  - `a202b6c` — replaced the former five-principle grid with four ordered stages, always-visible stage outputs, density-aware explanations/evidence and detailed acceptance/limitation records; added responsive semantic-token styling and Playwright coverage.
  - `24f6105` — changed the no-JavaScript acceptance test to read the production-prerendered `dist/index.html`, because the Playwright development server serves an empty React root without JavaScript.
  - `4906ce2` — made the Detailed-density assertions target an individual record instead of ambiguously targeting all four records.
- The four stages are **Specify**, **Build**, **Verify** and **Report**. Each stage shows its output; Comfortable and Detailed show explanations and repository evidence; Detailed also shows acceptance criteria and explicit limitations. Failures are described as returning to the stage that owns the root cause.
- Evidence links point to the normative Omni Edition 1 grammar, the NexusAgent repository, the exact Portfolio CI #295 run, and this handoff. The Verify stage explicitly states that #295 passed automated checks but deployment and production smoke checks were skipped.
- **CI evidence:** [Portfolio CI run #299](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46392003048), commit `4906ce2`, completed successfully. Type checking, unit tests, production build, Lighthouse budgets and all browser tests passed. This includes methodology coverage for Compact, Comfortable and Detailed density, a 360px viewport, all five locales and the production prerender without JavaScript.
- **Not claimed:** no local run was performed in this session; no Cloudflare deployment or live-site smoke test occurred; and a human visual review of the artwork across all themes is still outstanding. Run #299's deploy and production smoke steps were skipped for the same missing secret.
- The approved requirement in `docs/DESIGN.md` remains the design authority. Preserve four stages in every density; do not hide maturity, outputs or limitations that are essential to understanding the work.

### Next recommended milestones

1. **Close project-art production acceptance:** add the appropriately scoped `CLOUDFLARE_API_TOKEN` repository Actions secret, rerun a green `main` workflow, confirm that deployment and the production smoke checks execute and pass, then review the artwork across the four themes and supported viewport/density combinations. Never put the token in source control or chat.
2. **Configure branch protection:** require the `verify` check on `main` using repository settings. Confirm the rule is active.
3. **Activate and verify GitHub activity:** the UI and Worker implementation are already present, with partial/stale handling and seven-day KV retention. The GraphQL contribution calendar remains dependent on the server-side `GITHUB_TOKEN`; verify that secret on the deployed Worker and then exercise the live endpoint. Do not mistake public Atom push data for a complete contribution calendar.
4. **Activate secure contact delivery:** the form and Resend Worker adapter are implemented and CI-verified. Verify a Resend sender domain, then configure `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` as Worker secrets. Keep the `mailto:` fallback until a real delivery test succeeds. Do not fake success or publish a phone number.
5. Owner content confirmations still open: hero statistics (including 70+ endpoints and the 567/44 registry figures), CDAC wording, 2023 trainee employer/dates, availability, and HackerRank/Rootcode URLs. Do not publish these as facts before confirmation.


## Update: secure contact form implementation (2026-11-30)

- Added a visitor contact form with Name, Email, optional Phone and Message, five-locale labels/privacy copy, pending/success/failure states, bounded client input, and a direct `mailto:` fallback that remains visible without JavaScript.
- The same-origin Worker `POST /api/contact` validates a bounded JSON body and same-origin Origin, handles a honeypot, applies a three-per-15-minute best-effort fixed-window limit using the existing KV binding (HMAC-SHA-256 client-address digest keyed by the provider secret), and sends through a server-side Resend HTTP adapter with an idempotency key. Submitted content is not persisted in KV or written to logs. The endpoint fails closed if KV is unavailable and returns generic provider failures.
- Added Worker unit coverage for provider delivery and HTML escaping, missing sender configuration (503), origin and field validation, honeypot no-op, the three-submit rate limit, KV failures, oversized/malformed requests, and generic provider failures. Added browser tests for successful submission, preserved input on delivery failure, optional phone and direct email fallback.
- **Provider activation remains open:** account inspection on 30 November 2026 showed no Cloudflare zones/domains, no native Email Sending binding, and no existing contact Worker secrets. Configure a verified sender domain with Resend, then set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` as Worker secrets. `CONTACT_TO_EMAIL` is set to the already-public contact address in `wrangler.jsonc`. Until secrets are configured, the API deliberately returns 503 and the form reports failure; no visitor submission should be described as delivered.
- KV's eventually consistent read/modify/write counter is best-effort, not a globally strict rate limiter. The contact form retains the same Resend idempotency key when retrying unchanged input after a failed attempt; editing the form rotates that key. No message body, sender email or phone is stored in KV/logs.
- **CI evidence:** [run #303](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46419031409) passed the initial 16-file contact implementation. [Run #306](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46419984231) passed on `80e50ec`, including the final HMAC privacy, retry-idempotency, and top-level browser-test corrections: typecheck, unit tests, production build, Lighthouse budgets, and all browser tests.
- **Not verified:** run #306 skipped Cloudflare deployment and production smoke checks because `CLOUDFLARE_API_TOKEN` remains absent. The contact form has not been tested against a configured Resend account or verified sender domain. The account had no Cloudflare zone/domain and no relevant Worker secrets at the time of inspection. Until `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are configured, the endpoint correctly returns HTTP 503 and the visitor sees a failure state; the existing `mailto:` route is the working fallback.
- Rate-limit keys use HMAC-SHA-256 keyed by the server-side Resend API key, not a plain digest of the client IP. Rotating that API key resets the active rate-limit buckets. The KV counter remains best-effort because KV reads/writes are eventually consistent and not atomic.
- No production deployment, real email delivery, or live form acceptance is claimed.

 
## Update: production and repository-governance audit (2026-11-30)

- **Verified current source:** `main` is at `d73a9facb5afd3e03e3a3d7ff89c8cfe12f9e219`. [CI run #307](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46420513299) completed successfully for this exact SHA: typecheck, unit tests, production build, Lighthouse budgets and browser tests all passed.
- **Cloudflare production is stale:** the Cloudflare Worker Deployments API lists the newest active deployment as `45541e4e-729c-4cea-94e1-a958fd0cfd6c`, created `2026-11-11T13:22:54Z`, serving Worker version `47a3bb11-5080-4039-9df9-346c677dd6d0` (version 29) at 100% traffic. No later deployment appears in the deployment list. Commits through 30 November—including the project artwork, methodology and contact form—are therefore not established as live. The latest #307 workflow explicitly skipped deployment and production smoke checks because `CLOUDFLARE_API_TOKEN` is missing.
- **Worker bindings and secrets:** Cloudflare currently reports only `ACTIVITY_KV` and `ASSETS` bindings and an empty Worker secret list. `GITHUB_TOKEN`, `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are not configured. `CONTACT_TO_EMAIL` is a non-secret Wrangler variable. Do not infer that GraphQL contribution-calendar data or contact-email delivery works in production.
- **Contact-provider setup:** Resend test examples use `onboarding@resend.dev` with the special `delivered@resend.dev` test recipient; that is not a real delivery test to the portfolio owner's mailbox. For actual form delivery, add a domain the owner controls to Resend, publish the DNS records Resend supplies, verify its sending capability, then create a restricted API key and set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` as Worker secrets. Official references: [Resend domain verification](https://resend.com/changelog/domain-verification-events), [Cloudflare Workers integration](https://resend.com/cloudflare), and [Resend test email behavior](https://resend.com/changelog/sending-test-emails). Never use the test sender to claim a real visitor email was delivered.
- **Branch governance:** GitHub reports `main.protected=false` and the repository rulesets endpoint returns an empty list. A direct branch-protection read was forbidden to this GitHub app connection, and the connection has no repository-administration write permission. An owner/admin must enable branch protection and require the `verify` check; this session did not and could not change that setting.
- **Live-site visual acceptance:** a direct live-origin request could not be completed from this execution environment because DNS resolution failed, and the web fetcher could not open the Worker URL. This is an environment access limitation, not proof that the site is down. No human visual review of the artwork across four themes, densities and representative viewports has been completed. Keep that acceptance gate open until the deployed revision is known and the live page can be inspected.
- **Operational next actions:** configure the GitHub Actions deployment token; deploy and run the production smoke checks; visually inspect the project art and methodology across the four themes and supported layouts; configure `GITHUB_TOKEN` for the contribution calendar; configure a verified Resend sender domain plus `RESEND_API_KEY`/`CONTACT_FROM_EMAIL`; and require `verify` on protected `main`. Do not paste any API token into chat or commit it.

## Update: liquid glass v3 migration started (2026-12-01)

- Reference: the owner-approved standalone preview v3 (Liquid Glass Edition). Factual content unchanged; presentation migrates from standalone HTML into this Vite/React project.
- Branch: `redesign/liquid-glass-v3` (feature branch; no direct main pushes for this milestone).
- M1 (this commit): additive token layer in `src/styles/theme.css` (primitives, semantic roles, glass surfaces for all four themes, density-scaled spacing tokens, glass-panel utility, fallbacks, motion keyframes) and this documentation. No component markup changed yet, so existing tests should pass unchanged.
- M2: header migration (glass pill, "s." monogram, designation, sliding scroll-spy strip) with locale keys for all five languages.
- M3: section migration in dependency order (hero/explorer integration, about, domains, work, method, capabilities, GitHub, experience/timeline, direction, contact), reusing `src/data` and the Worker-backed GitHub activity. No duplicated lenses, detail views or console.
- M4: verification (typecheck, unit, build, bundle budget, browser suite, five-locale alignment) via CI on the branch; docs updated with evidence.
- The owner must approve the visual result before merge; production acceptance and Cloudflare deployment evidence remain separate gates as before.

## Update: M2 header and brand migration pushed (2026-12-01)

- Commit 2 on `redesign/liquid-glass-v3`: floating centered glass pill header (desktop), slim glass bar on mobile with the existing menu-toggle behavior preserved, lowercase "s." monogram with blinking period (CSS only, governed by the motion tri-state), designation line via the new `brand_designation` locale key, topline strip via `topline_left`/`topline_right` keys added to all five locales, and the sliding scroll-spy strip (active option slides into view; instant under reduced motion).
- New file `src/styles/v3.css` (imported last) carries the v3 presentation layer: glass header, panel material with `@supports` fallback to solid surfaces, project-card hover sheen inert on touch, forced-colors and print overrides, short-viewport slimming. No existing component styles were edited; overrides win by import order.
- Content unchanged: all section copy, data files, Worker API, lenses, console, and detail views are untouched.

## Liquid glass migration evidence (2026-12-01, continued)

- CI run #310 on PR #31: type check, unit tests, production build and Lighthouse budgets passed; the browser suite failed.
- Diagnosis: the last unscoped `html{scroll-padding-top:4.5rem}` rule applied at all widths. The old sticky bar sat at top 0 with a 3.5rem inner height, so a scrolled project detail landed 16px below the header (test window 8 to 40px). The floating pill starts 0.75rem from the top and is slightly taller, landing the target about 6px below the header, under the 8px minimum.
- Fix (this commit): the desktop media block re-declares `scroll-padding-top:5.5rem`, restoring the old header-to-content clearance; the topline strip is slimmed to 1.7rem to keep the first viewport close to its previous height.
- Second CI run on the scroll-clearance fix still failed the browser step. Working diagnosis: the residual suspect is the desktop first-viewport test (1648x785), where the topline strip plus the slightly different pill height add about 25px of flow height above the hero. This commit restores the hero top padding by the topline height on wide desktops (min-width 75rem), returning first-viewport geometry to the pre-migration values. If the third run still fails, the next agent must read the actual Playwright failure from the CI logs before touching presentation again.
