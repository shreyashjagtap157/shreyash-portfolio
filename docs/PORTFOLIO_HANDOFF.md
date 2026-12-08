> **Current operational pointer — 8 December 2026:** this historical handoff is superseded for branch/CI/deployment status by [docs/LOCAL_CONTINUATION.md](LOCAL_CONTINUATION.md), the ordered [docs/NEXT_STEPS.md](NEXT_STEPS.md), and the implementation report [docs/IMPLEMENTATION_AND_FIXES_2026-12-08.md](IMPLEMENTATION_AND_FIXES_2026-12-08.md). Current remote branch: `fix/public-copy-audit`, PR #33 open/draft, base `main` at `0105e6ebcfc8886ea996b9b23cd0dad03656a6d2`, last recorded head `96eb2af0d8d9d05603b7820a8b365eb3e8b8210a`, 14 commits ahead / 0 behind. Latest validation: [CI 47988003304](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/47988003304) passed (0 npm vulnerabilities, 73 unit tests, build, Lighthouse, 115 Playwright tests). Production is behind because the 1 December main CI skipped deploy when `CLOUDFLARE_API_TOKEN` was missing; see [DEPLOYMENT.md](DEPLOYMENT.md). The body below is retained as a historical record and must be reconciled against live source before use.

---

# Portfolio Project Handoff

> Canonical continuation document for future agents. Read this file before changing the portfolio. It records the verified repository baseline, completed work, current blockers, decisions, outstanding content confirmations, and execution order.

**Last reconciled:** 2026-11-29 (Asia/Kolkata)  
**Repository:** https://github.com/shreyashjagtap157/shreyash-portfolio  
**Default branch:** `main`  
**Last known application-code baseline:** `c614580319f33d89d169de3d9c49fba4b2296f9b` (`c614580`). Subsequent commits on main update documentation only: `f21b0d7` (expanded handoff), `55370ac` (design specification), and `ce0ad54` (README links). Reconcile live main before implementation.  
**Latest inspected CI snapshot:** [Portfolio CI run 46280276606](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46280276606) — production compilation and asset generation completed, but the final public-surface assertion failed because it still expected the old hero phrase `Engineering intelligent systems.`. No application fix was made in this session.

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
| `ce0ad54` | Link design specification and portfolio handoff | README discoverability update. |
| `55370ac` | Align design specification with user portfolio requirements | Added latest settings, density, reading-mode, visual-direction, project, timeline, research and contact decisions. |
| `f21b0d7` | Consolidate portfolio requirements and session handoff | Added complete latest user requirements, OS/portfolio references, asset-production guidance, next-agent sequence and session history. |
| `c614580` | Extend portfolio handoff for project and profile links | Earlier handoff additions. |
| `23b82a6` | Specify project navigation and semantic design system | Added project-detail navigation, profile-link and semantic token design requirements. |
| `0cc1b7e` | Cement engineering methodology in portfolio design | Added professional identity and the approved Specify → Build → Verify → Report methodology to the design specification. |
| `7c49a12` | Measure initial-route JavaScript against the bundle budget | Earlier implementation commit; establishes initial-route compressed-JavaScript budget measurement. |
| `52d62c5` | Fix portfolio test suite structure | Test-suite syntax/structure correction. |
| `d65cbec` | Redesign portfolio navigation, hero, preferences and experience | Main redesign implementation from this work session. |
| `cd6888b` | Fix development root rendering and More projects browser flow | Earlier verified portfolio work, before this redesign phase. |

These commits are in the remote `main` history. The previous session was explicitly stopped by the user; no further code changes, tests, deployments or background work were authorized after that stop. The current task is to preserve the state and create this handoff, not silently resume implementation.

## 3. Current CI and deployment status

Latest previously inspected workflow snapshot: Portfolio CI run `46280276606`, commit `c614580319f33d89d169de3d9c49fba4b2296f9b`. It completed with failure at the final public-surface assertion, after type checking, all 50 unit tests, Vite production compilation, prerendering, social-image capture, homepage screenshot capture, one-page résumé generation and initial-route bundle-budget measurement had completed. Lighthouse, browser tests, deployment and production smoke checks were skipped. See Section 15.15 for the exact error captured in the run log. Reconcile live Actions state before implementation; no workflow investigation or repair is part of this documentation handoff.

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


## 15. Consolidated requirements from the user's latest portfolio-design discussion (2026-11-29)

> This section is the authoritative continuation of the user's direct requirements in this conversation. It is a handoff for a future implementation agent. The current task was explicitly limited to documentation: do not interpret this document update as authorization to generate more design images, implement application changes, investigate workflows, fix CI, or deploy.

### 15.1 Scope and session record

The user asked for a durable handoff so a different agent can continue the portfolio without relying on this conversation's remaining context window. This documentation session has:
- Preserved the existing application work and existing project handoff.
- Linked the handoff from the README.
- Documented the canonical professional identity and hero-introduction direction.
- Cemented the four-stage engineering methodology in docs/DESIGN.md.
- Documented expanded project-detail navigation, profile destinations and semantic token architecture.
- Consolidated the latest detailed user requirements here.

Documentation commits already present on main before this update:
- 9e86e81 — add durable portfolio handoff.
- 6e39101 — link continuation handoff from README.
- 793c2e6 — define professional identity and engineering methodology.
- 0cc1b7e — cement methodology in the design specification.
- 23b82a6 — specify project navigation and semantic design system.
- c614580 — extend handoff with project and profile link requirements.

Previously implemented application commits remain:
- d65cbec — principal navigation, hero, preferences and experience redesign.
- 52d62c5 — unit-test structure correction.
- 7c49a12 — initial-route bundle-budget measurement correction.

These are historical milestones, not proof that the current production site contains the latest work. This documentation session did not alter the React application, fix the build assertion, run a deployment, or change production.

### 15.2 Explicitly rejected generated visuals

The user expressly rejected the assistant-generated portfolio images in this conversation as tacky, distracting and an eyesore. This is a hard design constraint:
- Do not add any of those generated images to the repository.
- Do not imitate their neon gradients, glowing UI, dense dashboard composition, artificial portrait, excessive cards or cyberpunk treatment.
- Do not use them as wireframes, design references, project artwork, screenshots or implementation acceptance examples.
- Do not generate more visual concepts unless the user explicitly asks for them again.
- Do not add generic stock or AI-generated imagery just to fill empty space.

The future agent should implement the site as a carefully considered modern front-end product: restrained, accessible, content-first, typographically precise, with purposeful whitespace, coherent geometry, calm colors and a complete semantic design-token system. Project diagrams should be authentic explanations of actual systems, not decoration.

### 15.3 Reference portfolio and operating-system/workstation visual research

**Primary portfolio reference requested by the user:** https://www.parthghayal.com (also try the www hostname explicitly). The earlier review of this reference informed the existing design comparison: compact identity/navigation header; concise hero; selected capabilities; projects with case-study entry points; engineering approach/methodology; experience; research/open-source and activity; contact and footer. The exact live page could not be re-verified through the retrieval check at the time of this handoff. The next agent must open the exact URL again at the start of implementation and record live observations. Do not claim it was re-verified here. If unavailable, preserve it as the user's named reference and do not substitute another person's portfolio. Use structure and interaction lessons only. Never copy Parth's personal biography, identity, metrics, copy, career claims, projects or achievements.

The user also wants an operating-system/workstation visual language informed by modern showcases that present desktop environments, window managers, shells and system interfaces as rendered screenshots or visual presentations. Research/reference leads recorded for the next agent:
- Desktop Environments screenshot database: https://desktopenvironments.wordpress.com/
- cafehaine/de_showcase: https://github.com/cafehaine/de_showcase
- Yumemiro OS Visual Experience gallery: https://yumemiro-os.github.io/gallery.html
- Chrome for Developers — Modern CSS Architecture: https://developer.chrome.com/docs/modern-web-guidance/guides/css/css/
- Martin Fowler — Design Token-Based UI Architecture: https://martinfowler.com/articles/design-token-based-ui-architecture.html

Treat these as leads to revisit and assess; do not treat them as endorsed templates or evidence that the user's projects have the pictured capabilities. The user mentioned an OS/desktop showcase name that sounded like “Rarity series” and a gallery/comparison of around thirteen systems, but the exact name or URL is unresolved. Do not invent what that phrase refers to. Search for the intended multi-system showcase during implementation; ask the user for the exact reference only if it is necessary to settle a design decision.

For the portfolio's own project presentation, use accurate screenshots only when an actual application, OS or desktop environment exists and can be captured. A concept/rendered image must be labelled as a concept; it must never be presented as a working desktop, running OS or deployed system. For projects without visual software, use restrained, technically accurate diagrams, architecture maps or workflow visualizations.

### 15.4 Header, logo and professional identity

- Use the canonical profile constants from src/data/profile.ts; do not duplicate the user's name or social URLs throughout the component tree.
- Show the existing logo/brand mark beside **Shreyash Satish Jagtap** in the header. Inspect public/logo.svg and public/logo-profile.png to determine the correct asset and treatment. Do not assume the PNG is a portrait from its filename.
- Maintain a compact, calm sticky header with primary navigation, one Settings/Preferences control and one clear Contact action.
- Avoid a permanent dense toolbar. Put secondary settings inside the Settings/Preferences panel.
- On mobile, use a small accessible navigation/menu surface with working anchors and focus management.
- Keep Pune at city-level granularity only. Never expose a street address.
- Never display the user's private phone number in the public portfolio or generated résumé.

### 15.5 Settings: theme, density, spacing, reading mode and motion

The settings interface should be discoverable from one Settings/Preferences button and remain hidden/collapsed until opened. Visitors must be able to personalize the presentation without letting settings controls contradict or overwhelm the portfolio content.

**Themes**
- Preserve and improve the four existing theme concepts: Void, Orbital, Blueprint and Aurora.
- All four themes must use the same semantic roles and component geometry, changing palette, surface treatment, background and selected theme-specific effects only.
- Theme-specific background treatment is permitted when subtle and legible. For example, Blueprint may use a restrained drafting grid/check pattern with gentle movement; Void may use an understated technical grid; other themes may have similarly quiet ambient movement appropriate to their identity.
- Do not add conspicuous visual effects, large moving background images, aggressive parallax, distracting particles, strong glow or heavy blur. Motion must not reduce readability or contrast.
- Verify WCAG AA contrast in every theme and every interactive state.

**Density and content depth**

Provide exactly three user-facing content-depth presets:
- **Compact:** least content, concise wording and reduced vertical space; preserve the meaning of every section and every project's purpose, role, maturity and essential evidence.
- **Comfortable:** moderate explanation and normal spacing; this is the default experience.
- **Verbose / Detailed:** fuller explanations, project descriptions, context, constraints, architecture, decisions, evidence, limitations and next milestones.

Density is two related but independent controls:
1. Content depth — how much explanatory information appears.
2. Spacing — section gaps, component gaps, card padding, line height and layout rhythm.

Changing Compact/Comfortable/Verbose should change both depth and spacing according to a coherent preset. If an additional manual spacing adjustment is exposed, it must be clearly separate from the content-depth control. Avoid overlapping controls that make the layout unpredictable.

Do not simply shrink fonts or use display:none for essential content. Preserve user/browser font scaling, readable type, focus visibility and a 44px minimum touch target. Do not hide status/maturity, dates, crucial role information or important limitations in Compact mode. Detailed-only content may be progressively disclosed but must remain accessible.

Map the existing persisted density values safely. If spacious is still stored, migrate it to the new Verbose/Detailed value without losing user preferences. Preserve a useful default when browser storage is unavailable.

**Portfolio reading/presentation modes**

Add a separate visitor-controlled presentation mode:
- **Balanced** — default presentation suitable for recruiters, hiring managers, engineers and general readers.
- **Engineering** — puts system architecture, interfaces, implementation, developer tools, constraints, trade-offs, tests, reproducibility, CI and engineering evidence first.
- **Researcher** — puts research questions, assumptions, literature/context, methodology, specifications, experiments, evidence, limitations, papers and open questions first.
- **Personal / Hobby** — puts approved personal interests, learning, experiments, side projects and creative work first. Do not invent personal stories or populate this view with unapproved/private content.

Reading mode and density are independent. Reading mode controls emphasis and ordering; density controls explanatory depth and spacing. All four modes must retain access to the same verified facts. Do not let any mode create a different employment history, suppress maturity warnings or exaggerate skills.

**Motion**
- Provide Auto, Reduced and Full motion options inside Settings and a compact equivalent in the footer.
- Auto respects prefers-reduced-motion.
- Reduced motion removes nonessential movement but preserves interaction feedback and all information.
- Full motion may enable restrained, purposeful transitions, but must not introduce constant distracting animation.
- Use centralized motion tokens for duration, easing, distance and behavior; pause in-view effects when off-screen.
- Motion must be progressive enhancement, never the sole means of understanding a state or process.
- The existing MotionControl and theme-init.js should be inspected and extended rather than duplicated.

### 15.6 Hero introduction and interactive media

The hero should introduce the real person and the engineering focus immediately:
- Professional identity and logo.
- City-level location.
- Concise evidence-backed engineering/research positioning.
- Core domains and meaningful links to work and résumé.
- One carefully integrated interactive visual/media area.

The user referenced an interactive hero/portrait/media component in Parth Ghayal's portfolio. Build a reusable, replaceable media component rather than hardcoding an unchangeable image. A future implementation prompt:

> Inspect the current hero and the user's exact reference page before implementation. Design a modern, accessible, responsive hero-media component that can host a user-supplied and approved portrait, workstation capture, project environment or short visual presentation. Keep the component independent from profile copy and identity data. Support a static image/poster fallback, responsive cropping and aspect ratios, loading/error states, meaningful alt text, and mobile layout. If video or animated media is used, default to muted/no-audio behavior, provide explicit pause/play controls, pause when off-screen, respect reduced motion and allow the user to disable motion. Do not autoplay audio, fabricate a portrait, use another person's photo, hotlink unlicensed media or make the hero depend on JavaScript. Keep the full professional introduction meaningful if the media is unavailable or disabled.

Do not use AI-generated fake portraits as a substitute for the user's actual image. The existing HeroExplorer.tsx should be inspected before adding another interactive component.

### 15.7 Capabilities and project content

- Capabilities should be grouped in evidence-linked domains such as AI & Agents, Backend & APIs, Languages & Compilers, and Quality & Delivery.
- A skill/capability should link to concrete projects or verified evidence rather than being an unsupported proficiency claim.
- Maintain clear project categories/filters and concise, meaningful summaries.
- Each project card should have a clear primary route into its expanded project details.
- Expanded project details must be directly linkable and use the existing project-detail/hash-routing architecture. Browser Back/Forward, direct navigation, focus placement and return-to-list behavior must remain functional.
- Include, when evidence exists: purpose/problem, user's role/contribution, constraints, architecture, decisions and trade-offs, implementation scope, stack, maturity, evidence, limitations, next milestone and related research.
- Keep live demo, source repository, docs/specification, releases/issues and paper links as distinct actions. Omit missing destinations; never guess URLs or display dead actions.
- Do not nest buttons/anchors or put active controls inside a clickable parent.
- Use accurate local project screenshots or restrained custom SVG/technical diagrams. The user specifically does not require the assistant to invent final project imagery; the user will arrange project artwork with another agent/tool. The handoff must explain what each system actually does so that agent can generate appropriate assets.
- Existing ProjectDetail.tsx, ProjectVisual.tsx, project data and route behavior must be inspected and extended, not replaced blindly.

Project imagery/content guidance for the separate asset-production agent:
- **Omni:** language/compiler project. Show the actual architecture: source → lexical analysis → parsing → semantic analysis → intermediate representation → available/verified code-generation targets. Show only verified stages and label unfinished/experimental stages clearly.
- **AetherOS:** operating-system project. Show the actual kernel/platform architecture and only real desktop/workspace/interface captures when available. Clearly distinguish the current RISC-V64 kernel/QEMU qualification work from a complete consumer desktop operating system.
- **UEP:** enterprise platform. Show genuine modules, tenant boundaries, roles/permissions, authentication/identity flows and workflow relationships.
- **Helios:** deterministic symbolic intelligence concept/core. Show symbolic state, reasoning/planning/decision structures, memory and the explicit boundary around untrusted neural/foundation-model perception. Do not imply the full runtime exists if it remains specification/concept work.
- **Nexus:** agent orchestration/runtime. Show real agent roles, dependency-aware work progression and the shared blackboard/message model; distinguish implemented from ongoing provider/MCP qualification.
- **Kilo Code fork:** show the coordinator/worker-agent stages and actual handoff/reviewer/execution boundaries; label unqualified components accurately.
- **APEX-VCS:** show the repository/object graph, changesets/history and verified VCS workflow; distinguish implemented acceptance evidence from requirements not yet manually validated.
- **Other projects:** derive the visual story from the actual source repository, documentation and evidence register. Do not infer an architecture from the project name.

### 15.8 Engineering methodology and project/task management

The approved core methodology remains **Specify → Build → Verify → Report**. It is a first-class, permanent part of the portfolio information architecture, not a generic decorative four-card row.

The content must explain the user's real approach:
1. **Specify:** investigate the problem and relevant official/primary sources; understand constraints; frame requirements; define architecture and decisions; specify measurable acceptance criteria.
2. **Build:** break large goals into tasks, dependencies and milestones; prioritize a backlog; implement bounded increments; record decisions; preserve history; commit and push reviewable progress. Explain project/task management as part of this stage without changing the four approved stage names.
3. **Verify:** run relevant unit/integration/browser tests, static analysis, builds, security checks, CI and deployment/smoke checks. Distinguish local validation from CI, and CI from deployed production evidence.
4. **Report:** record completed/partial work, maturity, exact evidence, failures, limitations, blockers and next steps in a continuation-friendly status report.

Each stage should show its purpose, its concrete output and project-linked evidence. Verification failure loops back to specification/build. Do not pretend every project is connected to live task trackers, CI APIs or real-time project telemetry. Clearly label static/example data.

### 15.9 Experience, education and certification layout

- Use a **single professional work-experience timeline**, not multiple disconnected employment timelines.
- The latest/current employment must appear first at the top, with earlier roles descending chronologically below it.
- Continue backward to the earliest verified professional work experience. The user referenced 2022 as the starting boundary, but that does not authorize an invented job in 2022. If the earliest verified employment is later, show the true earliest role.
- Current known role chronology to confirm against primary résumé/source data:
  - Puneri Pattern Pvt. Ltd. — Java Full Stack Developer with Generative AI (Intern), Pune, July 2026–present.
  - Chordz Technologies — Django Backend Developer (Intern), December 2024–March 2026.
  - Earlier Software Development Trainee — Configuration Management; role ended in 2023. Work included Python automation for server/mesh configuration management, later moved to Ansible. Employer and exact start date have not been established in the available context; do not invent.
- Put Education and Certifications in separate subsections, not interleaved as if they were jobs.
- Use verified role titles, organizations, date ranges and evidence-backed responsibilities/outcomes. Do not embellish internship roles into senior-level roles or attribute team/company output to the user without proof.

### 15.10 GitHub contribution evidence and external professional profiles

- For the current implementation, show attributable GitHub contribution activity and the user's own public commits/pushes only when source data clearly attributes them to the user.
- Include direct repository/commit links where useful. Be precise about the difference between total GitHub contributions, repository commits, merged PRs, and personal contribution to a team repository.
- Existing GitHubActivity and Worker activity endpoint should be inspected before extending them; do not assume the existing component provides a full per-commit feed if it currently displays only contribution calendar/recent push events.
- Leave an extensible place/data model for company/team contributions, to be populated later when the user supplies the evidence. Do not create company contribution claims now.
- Add distinct profile links:
  - GitHub: https://github.com/shreyashjagtap157
  - LinkedIn: https://www.linkedin.com/in/shreyash-jagtap-48a359356/
  - HackerRank: requested, but exact profile URL/username must be supplied or confirmed.
  - Rootcode: requested, but exact profile URL and intended destination must be supplied or confirmed.
- Use bundled local brand SVGs or clear accessible labels, never emoji brand marks, guessed URLs, runtime logo fetches or unlicensed external hotlinks.
- User will provide additional company/project contribution evidence later; reserve the integration point without fabricating it.

### 15.11 Research papers, publications and technical writing

- The user expects to prepare at least one or two research papers soon, but at the time of this handoff none of those forthcoming papers should be represented as already published.
- Add a research/publications section structure that can accommodate real papers when supplied.
- Paper data model should allow: title; complete author list/order; abstract; user contribution; status; date; venue/preprint server; DOI/URL; associated repository/data/artifacts; and limitations.
- Distinguish Draft, Submitted/Under Review, Preprint, Accepted and Published. Do not invent titles, publication dates, venues, DOI, acceptance or co-authorship.
- Add actual research papers when the user provides details, and link them to code/projects only when the relationship is genuine.
- Research notes and specifications are not automatically publications. Candidate research areas previously discussed (e.g. DNC, Tensor Ring, Helios) require source review and user-approved public framing.
- Technical articles/writing should be added only when publishable content exists; do not fabricate posts to make the section appear populated.

### 15.12 Contact form, privacy and communications

The user wants visitors to be able to contact them through the portfolio itself, rather than only clicking an email link.

The visitor-facing form should include:
- Name.
- Email.
- Phone (visitor/contact sender's phone; optional by default unless the user later says it is required).
- Message or inquiry.

Requirements:
- Name, email and message should be validated; email syntax and reasonable length limits must be enforced.
- Provide accessible validation errors, pending state, real success state and recoverable failure state.
- Implement a real server-side submission path through the existing Cloudflare Worker architecture or another explicitly approved, appropriately secured service. A frontend-only fake success toast is unacceptable.
- Keep mail provider/API credentials server-side as secrets; never expose them in client bundles.
- Apply abuse controls such as rate limiting, honeypot or equivalent protections, validation, payload bounds and safe logging that does not leak message contents.
- Document provider setup, privacy/data handling and deployment secrets. Do not silently introduce an integration that depends on user credentials.
- Public contact data should use the confirmed professional email and profile URLs. Never expose the user's private phone number without explicit separate approval.

### 15.13 Header/footer and navigation behavior

- Header: professional logo and name, core section navigation, a single Settings/Preferences button and a clear Contact action. Compact desktop header; accessible mobile menu sheet. Keep all settings hidden inside the panel until requested.
- Footer: identity, essential section links, verified professional profiles, source/repository link where appropriate, last-updated information and compact Auto/Reduced/Full motion control.
- The optional console/easter egg should be discoverable from the footer, never inserted in a way that distracts from primary content.
- Verify keyboard navigation, touch targets, focus states, focus return, Escape behavior, skip links, sticky-header scroll offsets and no horizontal overflow.

### 15.14 Locales, responsive behavior, accessibility and performance

- Preserve English, German, French, Hindi and Marathi dictionaries and locale parity tests for every new UI label.
- Translate interface/settings controls; keep long-form research papers/case studies in their original language unless an explicit translation effort is approved.
- Preserve the four established themes across all five locales.
- Test the previously documented viewports: 390×844, 430×932, 844×390, 820×1180, 1280×800, 1920×1080 and 2560×1080.
- Support narrow portrait, short landscape, tablet/foldable, desktop and ultrawide layouts. Cap content width on large screens; do not stretch copy or grids beyond readable measures.
- Use semantic HTML, logical heading levels, landmarks, visible keyboard focus, accessible labels, keyboard-operable tabs/dialogs, accessible form errors and suitable color contrast.
- Respect reduced motion at every layer, including background movement, theme transitions, hero media and project diagrams.
- Maintain performance budgets, lazy-load only appropriate non-critical media and avoid adding heavy animation/image dependencies without need.
- Preserve progressive enhancement so key content remains available without JavaScript where practicable.

### 15.15 Latest recorded CI blocker (historical diagnosis only; no repair performed here)

The last inspected run before this documentation update was Portfolio CI #46280276606, on commit c614580319f33d89d169de3d9c49fba4b2296f9b.

Its log showed:
- Type check passed.
- Unit tests passed: 50 tests across 3 files.
- Vite production compilation succeeded.
- Prerender completed.
- 1200×630 social preview image generation completed.
- 1440×1200 README/homepage screenshot generation completed.
- Résumé generation completed as one page.
- Initial-route JavaScript compressed size was 93,027 bytes against a 153,600-byte budget; that check passed.
- The final tools/check-public-surface.mjs check failed because prerendered HTML did not include the old literal “Engineering intelligent systems.”
- The current portfolio hero copy has changed; the next agent should reconcile the expected public-surface assertion with the approved current copy, rather than blindly restoring outdated text or weakening the public-surface check.
- Lighthouse, browser tests, Cloudflare deployment and deployed-site smoke checks were skipped after the failure.

This is recorded solely so the next agent knows the last known blocker. The handoff author does not perform the repair, rerun workflows, or claim the latest remote state remains unchanged. The next agent must verify before implementation.

### 15.16 Next-agent execution contract

The next agent is expected to continue the portfolio implementation from these repository documents. Follow this order:

1. Read this file, README.md, docs/DESIGN.md, docs/PROJECT_EVIDENCE_REGISTER.md, docs/internal/PROJECT_AUDIT.md, docs/DETAILS.md, docs/READER_EXPERIENCE.md and docs/DEPLOYMENT.md.
2. Inspect the live repository state and reconcile this handoff; do not blindly trust stale commit/CI statements.
3. Revisit the exact Parth Ghayal reference URL and the OS/workstation visual research leads. Record what is actually observed and separate inspiration from user-specific content.
4. Reconcile the current public-surface/build failure and other outstanding application defects from repository/workflow evidence; the current session did not fix them.
5. Implement the token architecture and visitor settings first: themes, density/content depth, separate spacing adjustment if justified, reading modes, motion and persistence.
6. Implement/finish the professional identity header and accessible hero-media component, reusing existing profile, image and explorer assets.
7. Implement engineering capabilities, selected projects, precise project-specific diagrams/media and expandable project details with real repository/demo/docs destinations.
8. Implement the four-stage engineering-methodology section and project/task-management narrative with actual examples.
9. Implement the single reverse-chronological experience timeline, with education/certifications separate.
10. Add attributable GitHub activity/commit evidence, profile links, and the research/publication data structure. Populate new company contribution and publication records only after the user supplies evidence.
11. Implement the real secure contact form, footer and remaining navigation/accessibility/localization details.
12. Verify all themes, reading modes, density/spacing combinations, responsive viewports, forms, routes, accessibility, performance and production behavior; document exact evidence and remaining limitations.
13. Push small, reviewable commits to main as authorized; keep this handoff and docs/DESIGN.md updated after meaningful milestones. Never force-push or invent validation/deployment results.

The user asked this documentation session not to spend time fixing builds or checking workflow limitations. That direction is followed here: this update only consolidates requirements and previously recorded evidence. A future implementation agent should conduct its own verification as part of actual engineering work.

### 15.17 Short prompt to start the next agent session

> Continue work on the personal portfolio in https://github.com/shreyashjagtap157/shreyash-portfolio. Read docs/PORTFOLIO_HANDOFF.md and docs/DESIGN.md completely before changing code. These documents capture the prior implementation history, user decisions, rejected design direction, required behavior, outstanding issues and execution order. Reconcile the live repository before implementation. The user explicitly rejected the previous generated portfolio mockups; do not reuse or imitate them. Reference www.parthghayal.com only for information architecture and interaction patterns, and research genuine OS/desktop-environment showcases for authentic system imagery. Implement a modern semantic token-driven front end, Settings-based themes/density/spacing/reader modes/motion, professional identity and hero media, project detail navigation, the Specify → Build → Verify → Report methodology, reverse-chronological experience, attributable GitHub activity, confirmed professional profile links, real research publications when supplied, and a secure visitor contact form. Keep project claims evidence-based, preserve all five locales and four existing themes, test accessibility/responsiveness/performance, push small verified milestones to main, and update the handoff after each milestone. Do not invent personal facts, links, metrics, research papers or project maturity.



## 16. Final documentation handoff update (2026-11-29)

The latest documentation-only updates are now pushed to the remote main branch:
- f21b0d7 — expanded docs/PORTFOLIO_HANDOFF.md with the latest user requirements and next-agent execution contract.
- 55370ac — expanded docs/DESIGN.md to align the design specification with the new decisions.
- ce0ad54 — updated README.md to direct future agents to read both documents before continuing.

The current handoff and design specification are the continuation source of truth. Read them before implementation and reconcile against the live repository.

No React/application code, assets, CI configuration, deployment configuration or production environment was changed as part of this final documentation-only update. The user explicitly asked this session not to spend time on workflow/build investigation or implementation; those tasks are delegated to the next agent.

