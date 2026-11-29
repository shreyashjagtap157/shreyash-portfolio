# Portfolio Project Handoff

> Canonical continuation document for future agents. Read this file before changing the portfolio. It records the verified repository baseline, completed work, current blockers, decisions, outstanding content confirmations, and execution order.

**Last reconciled:** 2026-11-29 (Asia/Kolkata)  
**Repository:** https://github.com/shreyashjagtap157/shreyash-portfolio  
**Default branch:** `main`  
**Verified HEAD at last handoff reconciliation:** `0cc1b7eda3237f63d64f072894e1b0ed324c16eb` (`0cc1b7e`); reconcile live main before implementation.  
**Latest CI:** [Portfolio CI run 46278448693](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46278448693) — failed at Production build.

## 1. Mandatory instructions for the next agent

1. Start by reading this handoff, `README.md`, `docs/PROJECT_EVIDENCE_REGISTER.md`, `docs/internal/PROJECT_AUDIT.md`, `docs/DESIGN.md`, `docs/DETAILS.md`, `docs/READER_EXPERIENCE.md`, and `docs/DEPLOYMENT.md`. Then inspect the live `main` branch and current workflow runs; this file is a checkpoint, not a substitute for fresh verification.
2. Do not assume this document is still current. Reconcile every status against source code, project repositories, commit history, CI and the deployed site before acting. Update this handoff whenever work is completed or the plan changes.
3. Preserve the user's identity, intent, factual accuracy, existing history, and project maturity distinctions. Never invent employers, dates, metrics, outcomes, merged PRs, publications, production readiness, or capabilities.
4. The portfolio must represent the user's actual professional profile and engineering work—not copy another person's biography, metrics, positioning, or personal story. The Parth Ghayal review is a layout/information-architecture reference only.
5. Implement rather than merely recommend when authorized. Work in small, reviewable milestones. Run relevant tests/builds and inspect CI results. Push verified progress to the correct remote in small bursts. Never force-push or rewrite history.
6. Do not claim deployment succeeded unless a deployment run and production smoke checks confirm it. Do not expose private contact details; the phone number must not appear in the public portfolio or generated résumé.
7. Keep the site useful to multiple audiences: technical hiring managers, recruiters, and general visitors. Maintain responsive behavior, accessibility, performance, localization and the existing reader preferences.
8. Separate verified facts, decisions, proposals, implementation, validation, blockers and open questions in progress reports.

## 2. Verified repository and commit baseline

The repository metadata confirms `main` is the default branch and the connected GitHub integration has push permission.

Latest commits, newest first:

| Commit | Message | Meaning |
|---|---|---|
| `7c49a12` | Measure initial-route JavaScript against the bundle budget | Latest pushed commit; CI run failed during production build. |
| `52d62c5` | Fix portfolio test suite structure | Test-suite syntax/structure correction. |
| `d65cbec` | Redesign portfolio navigation, hero, preferences and experience | Main redesign implementation from this work session. |
| `cd6888b` | Fix development root rendering and More projects browser flow | Earlier verified portfolio work, before this redesign phase. |

These commits are in the remote `main` history. The previous session was explicitly stopped by the user; no further code changes, tests, deployments or background work were authorized after that stop. The current task is to preserve the state and create this handoff, not silently resume implementation.

## 3. Current CI and deployment status

Latest previously inspected workflow: Portfolio CI, run `46278448693`, commit `7c49a12`. Documentation commits `793c2e6` and `0cc1b7e` were subsequently pushed; their workflow outcomes were not yet confirmed in the previous handoff. Recheck current Actions state.

| Workflow step | Result |
|---|---|
| Checkout, Node 22, dependencies | Passed |
| Dependency security audit | Passed |
| Python 3.12 and résumé build requirements | Passed |
| Playwright browser setup | Passed |
| Type check | Passed |
| Unit tests | Passed |
| Production build | **Failed** |
| Lighthouse budgets | Skipped |
| Browser tests | Skipped |
| Cloudflare deployment | Skipped |
| Production smoke checks | Skipped |

**Immediate blocker:** diagnose the production-build failure from the workflow logs. The exact root cause has not yet been established. Do not guess, and do not label the build fixed until a new CI run passes.

Cloudflare deployment is not confirmed for this latest commit. Earlier work identified a missing `CLOUDFLARE_API_TOKEN`; re-check the current workflow and repository deployment configuration rather than assuming that this remains the only deployment blocker. Do not request or print secret values.

## 4. What is already implemented

The current source tree at `7c49a12` includes the following relevant components and foundations:

- Responsive React/TypeScript portfolio application, localized content and project data.
- Updated navigation/header and hero, preference controls and experience content.
- Theme, density and language preference infrastructure, including `PrefsProvider`, `Controls`, `Dropdown`, `MotionControl` and `theme-init.js`.
- `HeroExplorer.tsx` is present; inspect its actual behavior before treating the proposed explorer work as wholly absent.
- `ProjectDetail.tsx` is already lazy-loaded. Do not list lazy loading as a new task.
- Featured project cards already include Problem/Result lines. Improve their quality if needed; do not duplicate the feature.
- `ProjectVisual.tsx` already exists with generic project visuals. The redesign proposal is to replace/upgrade these with bespoke project-specific illustrations, not to create the first visual component.
- Existing GitHub activity component and console easter egg exist.
- Existing locale dictionaries: English, German, French, Hindi and Marathi, with locale tests.
- Existing prerender/build, Worker API, deployment workflow, browser tests and Lighthouse configuration. Inspect before replacing or duplicating.
- `docs/PROJECT_EVIDENCE_REGISTER.md` and `docs/internal/PROJECT_AUDIT.md` are existing evidence/audit sources; keep them reconciled with this handoff.

## 5. Corrections and technical observations from the design review

- The earlier review incorrectly suggested `ProjectDetail` lazy loading and Problem/Result card lines were missing. They already exist.
- Font WOFF2 files load lazily; the earlier claim of ten eager imports was overstated.
- `Sora`, `IBM Plex Sans` and `IBM Plex Mono` are imported but, according to the review, no current token uses them. Confirm against current source before changing.
- `theme.css` declares `@font-face` paths under `/fonts/*.woff2`, while the reviewed `public/` tree had no `fonts/` directory. Verify actual network requests and remove/fix 404s based on evidence.
- `.delivery-*`, `.system-map`, `signal-travel`, `.research-layout`, `.paper-card` and `.principles-card` were reported as orphaned CSS hooks. Confirm each selector's current usage before implementation.
- Avoid repeating hedging language such as 'remains open / not claimed' in every card. Use a concise maturity legend and put detailed limitations on case-study pages.
- Remove internal agent-facing notes from public copy. Commit SHAs should appear only in a detailed evidence view, not ordinary public-facing summaries.

## 6. Target information architecture and redesign backlog

Treat this as the intended target, subject to implementation inspection and factual evidence. Keep existing working features where they already satisfy the goal.

### P0 — Repair and stabilize

- [ ] Fetch full logs for run `46278448693`; isolate and fix the production-build failure.
- [ ] Re-run typecheck, unit tests, production build and all applicable CI gates.
- [ ] Confirm the initial-route JavaScript budget and investigate any regression rather than weakening the budget without justification.
- [ ] Confirm the latest main commit has successful browser tests, Lighthouse budgets and production smoke tests.
- [ ] Verify Cloudflare deployment configuration and production deployment only after build/CI is green.
- [ ] Verify public homepage, résumé, social preview image, sitemap, canonical URLs, API behavior and security headers after deployment.

### P1 — Design-system and navigation polish

- [ ] Simplify the two-tier, roughly 150px header into a compact sticky navigation around 56px on desktop: monogram/name, six section anchors, primary contact CTA and a Preferences popover.
- [ ] Put location in the hero eyebrow rather than consuming header space; remove reader-lens controls from the header and keep reading order independent of density.
- [ ] Mobile navigation should use a compact bar and accessible menu sheet.
- [ ] Consolidate theme, density, language, motion and reading focus in Preferences; keep equivalent motion control in the footer.
- [ ] Density must control both spacing and content depth. Rename `spacious` to `detailed`, migrate stored values without losing preferences, and keep `comfortable` as default.
- [ ] Compact / Comfortable / Detailed should follow the design matrix in the original review. Never hide maturity/status in any density.
- [ ] Keep minimum text size at 12px; preserve browser font scaling; ensure touch controls have at least a 44px target.
- [ ] Fix unused font imports/tokens and invalid font paths based on network/build evidence.
- [ ] Standardize type scale and heading weights; preserve all four existing themes but vary palette/accent/radius/background without inconsistent typography.
- [ ] Run WCAG AA contrast checks for each theme, especially translucent Aurora surfaces; prevent theme flash using the existing early theme initialization.

### P2 — Hero and engineering range

- [ ] Replace the long hero heading/paragraph with a short evidence-led H1, concise 25–30-word introduction, eyebrow, View Work and Résumé CTAs, and three engineering-domain chips.
- [ ] Add a verifiable stats strip only after checking the source of every metric.
- [ ] Add/finish an interactive hero explorer with Language, Agents and Platform tabs; node selection should show a readout and connection path. Mobile layout should become a vertical stepper.
- [ ] Replace five skill tag clouds with four accessible engineering-range tabs: AI & Agents; Backend & APIs; Languages & Compilers; Quality & Delivery. Use keyboard arrow-key roving focus and link each tab to relevant evidence.

### P3 — Selected work and archive

- [ ] Use filter chips with counts and numbered featured cards.
- [ ] Create bespoke 16:10 SVG illustrations for Omni (compiler pipeline; codegen status must be accurate), Nexus (agent team/shared blackboard), Kilo (staged handoff and failure boundary), Helios (trusted symbolic core vs untrusted perception), and UEP (tenant × role matrix).
- [ ] Illustrations should animate only while visible and respect reduced-motion settings.
- [ ] Preserve Problem/Result lines already present; improve evidence and clarity rather than duplicating them.
- [ ] Convert secondary projects into a compact archive/table with name, maturity/status, stack and link.
- [ ] Every project must show a concise maturity badge (e.g. Research, Spec, Prototype, Alpha, Candidate, Production-qualified) and not imply that those stages are equivalent.
- [ ] Build real case-study routes such as `/work/omni`, with Context → Role → Constraints → Architecture → Decisions/trade-offs → Evidence → Limits/next. Add prerendering, sitemap and canonical metadata.

### P4 — Delivery method and technical depth

- [ ] Implement a four-stage delivery stepper: Specify (acceptance criteria) → Build (reviewable milestone) → Verify (tests/CI evidence) → Report (status/open-work ledger). Reuse existing `a_1…a_5` source content only after checking it.
- [ ] Add an Omni language/compiler depth section with evidence disclosure and capability cards: spec-first grammar, compiler foundations, ownership/region prototypes and CI gates.
- [ ] Add an Omni pipeline inspector for lex → parse → sema → IR → codegen, with statuses sourced from verified project evidence.
- [ ] Add a Nexus runtime view for roles, shared blackboard and dependency stages.
- [ ] Label fixed illustrative data clearly (e.g. 'Fixed data; no live network/model calls') unless the view truly connects to a live service.

### P5 — Experience, research, open source and writing

- [ ] Separate Experience, Education and Certifications instead of mixing them in one block.
- [ ] Show dated role timeline using confirmed dates, titles, organizations and evidence-backed outcomes. Do not invent missing employer/start-date details for the earlier Software Development Trainee role.
- [ ] Include Chordz Technologies and Puneri Pattern only with dates and responsibilities reconciled against the résumé and user-confirmed corrections. The latest user correction recorded Puneri Pattern as July 2026, not 17 June 2026.
- [ ] Research notes may cover DNC, Tensor Ring and Helios specification work only after checking actual source material and the user's intended public framing.
- [ ] List upstream open-source PRs only once merged; label open/draft PRs accurately.
- [ ] Add writing/articles only when at least two real, publishable pieces exist. Candidate topics include Omni specification decisions and evidence-first agent reporting; do not fabricate published articles.
- [ ] Skip an invented personal hardship/family story. Keep About concise and professional.
- [ ] Keep GitHub activity as a differentiator, compact by default and below Experience.
- [ ] Move the console easter egg out of the main content flow into a footer link such as 'Try the console'.

### P6 — Contact, footer and production polish

- [ ] Add a Copy Email action with accessible success feedback, mailto and social links.
- [ ] Do not publish the phone number.
- [ ] Availability and target role types must not be asserted until the user confirms them.
- [ ] Add footer motion control (Auto / Reduced / Full), source link and last-updated date.
- [ ] Add print stylesheet, designed one-page résumé without phone number, proper 404 page, PNG Open Graph image and language-aware favicon if not already present.
- [ ] Translate UI chrome across existing five locales. Keep long-form case studies and writing in English with a language note unless a broader translation is explicitly planned.

## 7. Responsive, accessibility and motion acceptance criteria

Test at these viewports: 390×844, 430×932, 844×390, 820×1180, 1280×800, 1920×1080 and 2560×1080.

- Phone portrait: single column, stacked hero, full-width CTAs, three-up stats, vertical explorer, full-width cards and 56px navigation.
- Phone landscape: no full-height hero; adapt to short viewport; two-column hero where space permits.
- Tablet/foldable: two-column grids where appropriate, stacked hero and consolidated preferences.
- Desktop: content width around 80rem; ultrawide capped around 90rem and centered.
- Use `100svh` rather than relying on `100vh` for full-height layouts; container queries for cards; `aspect-ratio` for illustrations; `clamp()` for typography; safe-area insets; scroll offset equal to sticky navigation.
- No horizontal page overflow; chips/tags wrap; hover effects only on fine pointers.
- Add visual regression coverage for two themes × three densities and `@axe-core/playwright` contrast/accessibility checks per theme.
- Motion should use transform/opacity/clip-path, tokenized 120/240/480ms durations and consistent easing. Under reduced motion, disable nonessential animation while preserving interaction/state feedback.
- Replace blanket animation disabling with token-based motion rules. Ensure `document.getAnimations()` is empty for the tested reduced-motion state.
- Avoid infinite decorative pulse/blink loops; pause in-view animations when off-screen.
- Use progressive enhancement so content remains visible without JavaScript; consider `content-visibility:auto` with intrinsic sizes for below-fold sections.

## 8. User-specific facts and content guardrails

Use the latest résumé and project repositories as the source of truth. The following are context to verify, not permission to embellish:

- Professional identity: Shreyash Satish Jagtap. `shocked_warrior` is a gaming handle, not the professional portfolio identity.
- Education: graduation in 2022; CDAC PG-DAC completed in 2024. Confirm exact institution/qualification wording from the résumé.
- Earlier Software Development Trainee experience included Python configuration-management automation for servers/mesh and a move to Ansible. Employer and start date are not established in the recorded context; do not invent them.
- Chordz Technologies internship: December 2024–March 2026, subject to résumé/source verification.
- Puneri Pattern internship: July 2026, subject to exact résumé wording.
- Chordz résumé evidence was previously reported to support 70+ REST endpoints. Verify exact meaning and attribution before publishing.
- A previous portfolio inventory counted 14 selected repositories. Recount from current project data before publishing.
- Omni registry was previously reported as 567 rules across 44 domains. Recheck the current registry and define exactly what is counted before publishing.
- AetherOS has progressed beyond specification-only claims; previous repository evidence recorded a RISC-V64 kernel and a bounded QEMU boot-qualification milestone. Do not describe the complete general-purpose OS as finished without fresh repository evidence.
- Project interests include compilers/languages, operating systems, backend/enterprise systems, symbolic AI, agent architectures, research and original technology. Distinguish interests/ambitions from completed professional experience.
- Never use another portfolio owner's metrics, biography, family story, title, claims or copy as the user's content.

### Confirmations still needed from the user

- [ ] Which exact hero statistics may be published, with the intended definitions and attribution.
- [ ] Whether to state immediate availability and which role types to target.
- [ ] Whether any upstream PRs have merged and whether any articles/research notes are actually published.
- [ ] Confirm the exact earlier trainee employer/title/date if the résumé does not provide it clearly.
- [ ] Confirm whether public portfolio should mention location as Pune, Maharashtra.

Until confirmed, omit these claims or label them as pending—not as facts.

## 9. Required execution sequence for the next session

1. Re-read this handoff and inspect current `main`, the complete latest CI logs, and current production deployment state.
2. Diagnose the production-build failure and fix its root cause. Push a focused commit; wait for and inspect CI.
3. Complete the design tokens, density migration, motion model, typography/font fixes and contrast tests.
4. Consolidate navigation/preferences/footer controls and verify keyboard/mobile interaction.
5. Complete hero, evidence-backed statistics and engineering explorer; resolve user-confirmation dependencies by omitting unconfirmed claims.
6. Complete engineering-range tabs, bespoke project visuals, featured work and archive.
7. Implement delivery stepper, Omni/Nexus fixed-data inspectors and domain-depth evidence panels.
8. Reconcile experience, education, certifications, research, OSS and writing against primary evidence.
9. Implement case-study routes and production metadata, then finish responsive, accessibility, localization, performance and browser coverage.
10. Deploy only after all required CI gates pass; run production smoke checks and update the evidence register and this handoff.

At each milestone: record commit SHA, files changed, tests actually run, CI run URL/result, deployment result if applicable, known limitations and next action. Push verified work in small bursts.

## 10. Session start prompt

Paste this when starting a new agent session:

> Continue the portfolio project strictly from `docs/PORTFOLIO_HANDOFF.md` on the GitHub repository `shreyashjagtap157/shreyash-portfolio`. First inspect the current `main` HEAD, this handoff, the evidence register, project audit, relevant source files, latest GitHub Actions runs and current production state. Reconcile the handoff with live evidence before changing anything. Start with the unresolved production-build failure from CI run 46278448693, diagnose its root cause, and proceed through the ordered backlog. Preserve the user's actual identity and intent; never invent personal facts, metrics, project maturity, merged PRs or publications. Keep status distinctions explicit. Implement, test and validate rather than only planning. Push each verified milestone to `main` in small commits, never force-push, and update this handoff and evidence register after each milestone. Do not claim deployment until production checks pass.

## 11. Update log

- 2026-11-29: Reconciled the portfolio redesign work against remote `main` and latest GitHub Actions run. Confirmed commits `d65cbec`, `52d62c5`, `7c49a12` are pushed. Confirmed typecheck and unit tests passed, production build failed, and downstream CI/deployment stages were skipped. Added this durable handoff so future sessions can continue without relying on conversation history.

---

**Maintenance rule:** This document is a living continuation record. Update the status tables, commit/CI evidence, blockers and next steps whenever work progresses. Do not let a later agent treat an old checkbox or status as current without re-verification.
## 12. Professional identity, hero introduction and visual asset

- Use the canonical professional identity already defined in `src/data/profile.ts`: `NAME = Shreyash Satish Jagtap`, with the existing LinkedIn, GitHub, résumé and email constants. Do not create a competing identity record or use `shocked_warrior` as the professional name.
- The repository contains `public/logo-profile.png` and `public/logo.svg`. The former is an existing profile/brand asset candidate. Before placing it in the hero, inspect its actual appearance, dimensions, crop, transparency and accessibility implications. Do not assume it is a portrait or suitable hero image based on its filename.
- Treat the hero introduction as the visual introduction to the engineer: identity/name, concise positioning, location at city level only, evidence-backed domains, and a deliberate visual asset or interactive engineering explorer. The image must support the professional identity rather than compete with the message. If `logo-profile.png` is not a suitable introduction image, create a project-specific abstract engineering visual from verified concepts; do not fabricate a personal photograph or identity mark.
- Preserve the current identity data source and avoid hardcoding duplicate names, URLs or contact details in new components. Keep phone details out of public output.
- The existing hero already renders eyebrow, H1, reader-adapted introduction, domain chips, résumé/work CTAs, three stats and `HeroExplorer`. Refine this structure rather than rebuilding it blindly. Verify the provenance and current accuracy of all three stats before publication.

## 13. Engineering methodology — permanent design requirement

The engineering methodology is part of the portfolio's core design language and information architecture. It must be visibly integrated into the main experience and documented in `docs/DESIGN.md`; it is not merely an optional future widget or a decorative process graphic.

Use the four-stage delivery loop as the canonical model:

1. **Specify** — problem framing, constraints, explicit requirements, architecture decisions and testable acceptance criteria. Output: a reviewable specification and acceptance checklist.
2. **Build** — implementation in bounded, reviewable milestones with traceable decisions and preserved repository history. Output: working implementation and focused commits.
3. **Verify** — tests, static analysis, builds, security checks, CI, reproducibility and deployment/smoke evidence where applicable. Output: dated verification evidence with exact scope and result.
4. **Report** — completed scope, current maturity, evidence, limitations, blockers and next actions. Output: an honest status record and continuation handoff.

Design requirements:
- Present the loop as a clear, responsive four-stage stepper or equivalent interactive sequence, with keyboard/touch access and a readable static fallback.
- Each stage must explain its purpose, the work performed, and the concrete artifact/evidence that leaves the stage. Selecting a stage may reveal details, but the full sequence and meaning must remain understandable without interaction.
- Connect each stage to real portfolio evidence: specifications and architecture docs; repository milestones/commits; tests and CI/build results; status/evidence registers and handoff documents. Do not display fabricated live progress or imply a live integration when the content is fixed.
- Keep the methodology consistent across the hero introduction, the dedicated 'How I build' section, case-study structure and project maturity/evidence disclosures. Avoid repeating the same copy verbatim in every location; each presentation should serve its context.
- The visual treatment should communicate a continuous feedback loop, not a simplistic claim that engineering is always strictly linear. Show that verification can send work back to specification/build when findings require correction.
- Support Compact, Comfortable and Detailed density modes: Compact shows the four stages and concise outputs; Comfortable adds explanations and examples; Detailed exposes acceptance criteria, evidence, limitations and decision records. Never hide a stage or maturity/status.
- Respect all four themes, five locales for interface labels, mobile/landscape/desktop layouts, keyboard navigation, visible focus, reduced motion and WCAG AA contrast.
- Use only restrained transform/opacity/clip-path motion. Motion must be optional and must not carry information unavailable in the static state.

Acceptance criteria:
- [ ] All four stages appear in the main portfolio and are reachable from the main navigation/section flow.
- [ ] Each stage has an explicit input/purpose and tangible output/evidence.
- [ ] Verification includes failure/iteration paths, not only success.
- [ ] Stage selection works with keyboard and touch; reduced-motion mode remains fully understandable.
- [ ] Each stage links to real, current examples from the user's repositories or documentation.
- [ ] The methodology remains consistent with case studies and the project evidence register.
- [ ] Tests cover all themes, densities, supported locales and key responsive viewports.

Future agents: treat this methodology as an approved design decision. You may improve its interaction and visual execution, but do not remove it, collapse it into generic 'work process' copy, or replace it with unsupported claims without explicit user direction.
## 14. Additional approved requirements — project navigation, profile links and visual direction (2026-11-29)

### Project cards and expanded case studies
- Project cards must open a complete, directly linkable expanded project detail view using the existing hash-routing and ProjectDetail architecture. Preserve browser Back/Forward and accessible focus/return behavior.
- Expanded details should cover problem/purpose, role/contribution, constraints, architecture, decisions/trade-offs, implementation scope, stack, maturity, evidence, limitations, next milestones and related research where supported.
- Separate project destinations into explicit actions: live demo (only if real), source repository, docs/specification, releases/issues, and related publication. Never invent URLs or render empty actions.
- Keep the card's main navigation target separate from its repository/demo/documentation anchors. Do not nest interactive controls.

### Professional profile links
- Canonical verified links in src/data/profile.ts: GitHub https://github.com/shreyashjagtap157 and LinkedIn https://www.linkedin.com/in/shreyash-jagtap-48a359356/.
- User also requested HackerRank and Rootcode. Exact URLs/usernames have not been provided in available conversation context; add them only after the user supplies or confirms the destinations. Do not guess.
- Use bundled local SVG brand marks with accessible text/names. No emoji brand marks, runtime logo fetching, or external image hotlinks. Profile links must be distinct from project destination actions.

### Rejected visual references
- The user explicitly rejected the previously generated portfolio concept images as distracting/eyesore and said not to use them. Do not reuse, imitate or reference those images in implementation or design review.
- Do not substitute generic stock imagery or generated futuristic dashboards. Use a restrained, contemporary semantic design system and bespoke technical project diagrams only where they explain the actual project.

### Semantic token-driven front-end requirements
- Implement a coherent design-token system with foundation, semantic color, typography, spacing, sizing, radius, border, elevation, layering, focus, motion, layout, component and state tokens.
- Map all four existing themes to shared semantic roles; components must not hardcode theme-specific colors or arbitrary spacing.
- Keep components composable and styles scoped. Use semantic HTML, logical headings, landmarks, articles/lists, buttons for state changes and anchors for navigation.
- Keep existing five locales, reader lenses, themes, density preferences, responsive behavior, reduced-motion support and accessibility requirements.
- Visual style: disciplined typography, deliberate whitespace, restrained palette, clear hierarchy and consistent geometry. Avoid excessive glow, glassmorphism, neon decoration, cluttered grids and decorative animation competing with content.

### Implementation order additions
- After the P0 production-build blocker is fixed and CI is green, inspect existing ProjectDetail, project data, ProjectVisual, profile data and routing before changing them.
- Extend the existing project detail model and component rather than replacing the routing system. Add verified project action URLs and accessible expansion behavior.
- Add GitHub/LinkedIn through the canonical profile data; leave HackerRank/Rootcode disabled or absent until exact URLs are confirmed.
- Add the reusable local-icon professional links component and test external-link accessibility and safe navigation.
- Update this handoff and docs/DESIGN.md whenever these requirements are implemented or their status changes.
