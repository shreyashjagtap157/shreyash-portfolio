> **Current continuation status — 8 December 2026:** the active work is on remote branch `fix/public-copy-audit`, PR [#33](https://github.com/shreyashjagtap157/shreyash-portfolio/pull/33) (draft). Do not start from an old branch SHA in this prompt. Read [LOCAL_CONTINUATION.md](LOCAL_CONTINUATION.md), [NEXT_STEPS.md](NEXT_STEPS.md), [IMPLEMENTATION_AND_FIXES_2026-12-08.md](IMPLEMENTATION_AND_FIXES_2026-12-08.md), [DEPLOYMENT.md](DEPLOYMENT.md) and [docs/README.md](README.md) first. Last verified branch head: `96eb2af0d8d9d05603b7820a8b365eb3e8b8210a`, based on main `0105e6ebcfc8886ea996b9b23cd0dad03656a6d2`, 14 ahead / 0 behind. CI [47988003304](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/47988003304) passed with 0 npm vulnerabilities, 73/73 unit tests, full production build, Lighthouse budgets and 115/115 Playwright tests. Production Worker version #29 is still at 11 November 2026 because the 1 December main CI could not deploy without the GitHub Actions secret `CLOUDFLARE_API_TOKEN`; no Worker was modified. PR remains draft, not merged. Preserve local work, never force-push, never deploy from the feature branch, and do not expose secrets. Older instructions below are retained as original context; current status and next actions in the linked documents take precedence.

---

# Prompt for the next agent: complete the portfolio

You are continuing work on the owner's personal portfolio. Read this whole prompt before acting. Sections 1 to 3 state what the owner asked for. Do not weaken, reinterpret or drop any of it. Where something is a recommendation rather than an instruction, it is marked "Recommended".

## 0. Repository and first reads
- Repository: `shreyashjagtap157/shreyash-portfolio` (public). It is a Vite + React 19 + TypeScript project served by a Cloudflare Worker with static assets.
- Read, in this order: `docs/PORTFOLIO_HANDOFF.md` (what the previous agent did and what the owner asked it to do), `docs/DESIGN.md` (the design specification), `docs/HANDOFF_NEXT_AGENT.md` (latest state and update notes), `docs/DEPLOYMENT.md`, `README.md`.
- The owner will give you one more document: the earlier agent's understanding of the owner (education, work experience, projects, how he works, his wild ideas, his motivation to build, how he tests and deploys). The owner has spent the most time with that agent, so it knows him well. Use it as the content source when it arrives. Until then, build the architecture and structure only.

## 1. What the owner asked for (faithful requirements)

### 1.1 Overall goal
- Update the portfolio so it is entirely modernized, highly modernized: use the latest front-end design schema and style, including semantic design tokens.
- It must be highly interactive, with the most animations in both quality and quantity, for every single component rendered by the React/Vite project.
- It must be state of the art in every aspect, and space grade, military grade and enterprise grade in every aspect.
- It must be extremely professional.
- Complete the architecture and the structural implementation. The owner will supply the content (what to say about him) afterwards.
- Update the content of the existing components using the repository as the reference: the previous Git repository implementation (themes, density, reading modes, preferences) is the template and reference for the entire update.

### 1.2 Reference portfolio
- The portfolio should have the same components and elements as Parth Ghayal's portfolio: https://parthghayal.com/ (Senior AI Engineer and Forward Deployed Engineer).
- Replicate its structure, components and elements. Do not copy his text, metrics, personal story or claims; fill every component with the owner's own verified content.
- Its structure, for reference: slim sticky navigation with a monogram and a contact call to action; hero with eyebrow, short heading, two-line intro, two call-to-action buttons, domain chips, an interactive architecture explorer with tabs and a readout, and three stat tiles; an "engineering range" section with four tabs, each with detail, bullets and chips; selected work with filter tabs and counts, numbered project cards each with a custom illustration, summary, tags and a case-study link; a "how I build" section with principles; a delivery-loop stepper with "what leaves this stage"; a domain-depth section with an evidence disclosure and capability cards; an interactive demo with tabs and a role lens, labelled as illustrative; an experience timeline with dates, roles and chips; research and open-source (paper card, merged contributions); writing (article cards); a personal section with education; events and community; contact with a call to action, mailto, a copy-email button and social links; a footer with a motion toggle and a no-script fallback.

### 1.3 Animation
- Update the animations across the whole site. Aim for the most animations in quality and quantity, on every component. Every animation must be purposeful, performant (transform, opacity and clip-path only) and must respect the motion setting (Auto, Reduced, Full) and `prefers-reduced-motion`.
- Cover at least: staggered hero entrance; scroll reveals; count-up stats; a sliding active-section indicator in the navigation; scroll progress; card tilt and spotlight on fine pointers; animated per-project illustrations that pause when off-screen; explorer path drawing and readout transitions; tab and stepper panel transitions; timeline line drawing; disclosure open and close; a single consistent theme-change transition; a drawn-in contribution graph; animated contact states.

### 1.4 Responsive rendering and density
- Define and implement the rendered views for different screen sizes and aspect ratios.
- Define and implement what to render for each density: comfortable, compact and verbose (the repository calls the verbose level "detailed").
  - Compact: minimum spacing and the least content (headings, status, short summaries, links), without hiding maturity or status.
  - Comfortable (default): balanced spacing with the normal content set.
  - Verbose/detailed: generous spacing and the fullest content (all disclosures open, full problem/approach/result/limits, evidence, full timelines).
- Treat density as two axes: spacing and content depth. Use a font scale in relative units so the user's browser font-size setting is respected.
- Recommended viewport classes: phone portrait, phone landscape, small tablet/square/foldable, tablet landscape and small laptop, desktop (16:10 and 16:9), ultrawide (21:9 and wider). Use container queries, fluid type, `svh`/`dvh`, safe-area insets, `aspect-ratio` on illustrations, pointer- and hover-aware styles, 44px minimum touch targets and no horizontal page scroll.

### 1.4a Header and footer
- Header: the owner wants the ability to select themes, density and the preview of how the portfolio should be displayed (the reading/presentation mode), as in the existing repository implementation. Add language and motion control. Keep it slim and professional.
- Footer: build it properly (identity, links, profile links, motion control, last-updated stamp, source link, console link).

### 1.5 Component-by-component feedback from the owner
1. **First HTML design preview:** the owner found it tacky and bland. Do not reuse that design. It is not in the repository.
2. **System Explorer:** the number of buttons/options must change for every system or project according to its own requirements, not a fixed three. (Foundation done: per-system component sets; extend and polish.)
3. **Project cards:** too big, and without proper images. Make them compact, and give each project a custom visual designed from that project's description and details, as Parth Ghayal's portfolio does. Examples: a compiler pipeline for Omni; an agent graph with a shared blackboard for NexusAgent; staged handoffs for Kilo; a trusted-core and untrusted-perception boundary for Helios; a tenant-and-role matrix for the education platform; a capability and kernel diagram for AetherOS. Keep maturity badges.
4. **Education:** present it as a timeline like work experience. (Foundation done.)
5. **Certifications:** the owner has few, and most are free. Show them side by side with education. (Foundation done; do not claim price or level unless the owner confirms.)
6. **Work experience:** the timeline has problems and only three entries. Update it; the owner will give details later. Make it data-driven and extensible.
7. **How I build and how I make decisions:** it is a single-line animation and not detailed enough. Replace it with a detailed, interactive treatment (for example a tabbed Specify, Build, Verify, Report loop with what leaves each stage, evidence, decisions and trade-offs, and the loop back when verification fails). Use the owner's profile document for the content.
8. **GitHub contributions:** present them properly (graph, scope, recent activity and repository context).
9. **Research papers:** reserve a component for papers the owner may publish. (Structure done; the section stays hidden until real entries exist.)
10. **Contact:** the earlier representation was tacky; redesign it professionally (copy-email button, availability, profile links, validated message form).
11. **Header and footer:** as in 1.4a.

### 1.6 Working conditions the owner stated
- The owner's usage limits are small. Work in small, verified checkpoints. After each milestone, update `docs/HANDOFF_NEXT_AGENT.md` with what was done and what remains so another session can resume exactly. If you are about to run out of limits, finish the current step, verify, push, and write the handoff first.
- Push finished work to `main` and merge it, but only when the checks below pass.

## 2. Current state of `main` (verified)
- Main contains the owner's previous work plus: per-system System Explorer (Omni 6, AetherOS 4, NexusAgent 5, Kilo 4, Helios 5, UEP 6 components; domain tabs and system chips); a reusable `Timeline` component for experience and education; education beside the Anthropic Academy courses; a reserved, validated research-and-publications section; motion tokens and a reveal hook; Education added to the default Balanced layout; the CI public-surface check reading the heading from `en.json`; a project-detail alignment fix below the sticky `.site-header`; and repaired browser tests.
- Key files: `src/data/systems.ts`, `src/data/credentials.ts`, `src/data/publications.ts`, `src/i18n/publicationLabels.ts`, `src/components/{HeroExplorer,Timeline,Publications,Sections,ProjectDetail,Header}.tsx`, `src/motion/useReveal.ts`, `src/styles/{theme,app,components}.css`, `tests/`, `tools/`.
- The tree on `main` was compared with the verified local tree and is identical. Locally, type check, 59 unit tests, build, prerender, the bundle budget (about 97 KB gzip against a 150 KB limit) and all 101 browser tests passed. The GitHub Actions result for the latest main commit was not checked; confirm it before building on top.

## 3. Rules that already govern this repository (do not break them)
- Never publish unverified claims, metrics, dates, employers, DOIs, venues or co-authors. Mark pending items instead. Pending the owner's confirmation: the hero statistics (70+ REST endpoints, 14 repositories, 567 rules across 44 domains), the CDAC PG-DAC entry (hidden until its institution and qualification wording are confirmed), the employer and dates of the 2023 trainee role, the HackerRank and Rootcode profile URLs.
- Keep maturity statements honest: Specification, Prototype, Alpha, In progress. Never present specification-only work (for example Helios) as implemented.
- Do not put the owner's phone number on the site or in the résumé.
- Do not store or print secrets. Never force-push. Do not weaken the content security policy in `public/_headers`.
- New interface strings need all five locales (en, de, fr, hi, mr); `src/i18n/locales.test.ts` enforces key parity. Long-form case-study content may remain English only.
- The contact endpoint, if built, must validate input, use a honeypot and a KV rate limit, keep message text out of logs, and return a clear 503 when its provider secret is missing (never a fake success).

## 4. Recommended technical approach
- Tokens in three tiers (foundation, semantic, component) in CSS, validated by a unit test that every theme defines every semantic role and every `var(--x)` resolves. Keep the four themes (Void, Orbital, Blueprint, Aurora) but vary only colour, accent, radius and background; run a contrast check per theme.
- Motion tokens (`--mo`, durations) that go to zero under reduced motion; replace blanket `animation: none` rules so that state feedback survives. Add Auto, Reduced and Full.
- Prevent the theme flash with the external `theme-init.js`. Prerender the hero and project content at build time.
- Presentation modes: Balanced, Engineering, Researcher, and Personal (show Personal only when the owner has approved content for it).
- Use the GitHub GraphQL API with a read-only secret for contributions if possible, with a longer stale cache; otherwise keep the existing fallback.

## 5. Verification and delivery requirements
- Run before every push: `npx tsc --noEmit`, `npx vitest run`, `npx vite build`, `node tools/prerender.mjs`, `node tools/check-bundle-size.mjs`, and the Playwright suite (`npx playwright test`). Keep the initial-route gzip size under 150 KB.
- Add tests for every new component: unit tests for data and validation, Playwright tests for behaviour at 360, 768, 1024, 1440, 1920 and 2560 widths and a landscape phone, for each theme and density, and with reduced motion. Add an axe contrast check and screenshot comparisons for two themes by three densities.
- Never leave `main` red. The previous merge went in with a failing `verify` check. Do not merge until `verify` is green, and recommend to the owner that `verify` be a required check on `main`.
- Commit in small, clearly named commits. If you cannot push (for example the GitHub connector is read-only), export a patch file with `git format-patch` and tell the owner exactly how to apply it.
- Report honestly: separate what you ran locally from what CI ran, and say plainly what you could not verify.

## 6. Owner's own words (verbatim excerpts, with clarifications in brackets)
- "I need the portfolio to be entirely modernized, highly modernized, like use latest front-end designing schema, front-end designing style, or something like token semantics for the front-end design for the portfolio. I need it to be highly interactive, have the most number of animations in terms of quality, quantity, for every single component rendered on the portfolio using the React or Vite project."
- "I need you to update the portfolio to be the most modernized, state-of-the-art in every aspect, along with being space grade, military grade, enterprise grade, and whatnot for every aspect of the portfolio."
- "Complete the architecture and structural implementation for the portfolio, and I'll do the rest of giving you the content."
- "I want updates in the animations, details like rendered views for different types of screen ratios, what to render for density types, like how and what to display for comfortable density, compact density and verbose density."
- "Let the portfolio be extremely professional. Also, my portfolio is to have the same components and elements like that in the portfolio [Parth Ghayal, https://parthghayal.com/]."
- "The design for the portfolio preview you were previously using is too tacky, and it's too much of a blandness."
- "Update the number of buttons or options in the System Explorer for every type of system or project itself, so to change according to its requirements."
- "The project cards ... generated too big, and there's no proper images ... a custom design for the contents of image ... based on the contents or description or details of the project itself."
- "Education ... needs to be similar to work experience as a timeline ... certifications ... I've done less certifications here, and most of it are free ... mention it side by side along with the education."
- "Work experience ... you have only given about 3 options in it. Needs to update that as well. I'll give you the details later."
- "How I build and how I can make decisions ... too much of a single line animation. It's not detailed enough. I'll give you the details of my profile."
- "GitHub contributions. You have not mentioned it properly."
- "Research paper I might publish in a while ... reserve a component for that part."
- "Contact ... too much of a tackiness. Needs to update as well."
- "Header and footer ... in the header, I might require for you to add themes, the capability to select themes, density, then the preview of how the portfolio should be displayed. You should have seen the previous Git repo implementation. You can use that as a template or reference to update the portfolio entirely."
- "My limits are too less for me to work with ... pause during task ... start working on it automatically after your limits refresh." (No tool exists to auto-resume. Instead, keep the handoff current after every milestone so work can resume without loss.)

---

## Continuation update — 8 December 2026

This section is the current operational state and supersedes older verification statements above where they conflict.

### Repository / branch
- Repository: `shreyashjagtap157/shreyash-portfolio`.
- Work branch: `fix/public-copy-audit`.
- Review PR: [#33 — Audit visitor-facing copy across all locales](https://github.com/shreyashjagtap157/shreyash-portfolio/pull/33).
- The work branch is based on `main` at `0105e6ebcfc8886ea996b9b23cd0dad03656a6d2` (1 December 2026); it has not merged or deployed.
- The owner's separate local checkout was not accessed or modified.

### Dependency security remediation
- The branch's lockfile was refreshed only through `npm update wrangler --package-lock-only --ignore-scripts --no-audit --no-fund`.
- Committed dependency chain: `wrangler@4.171.1 → miniflare@5.20261203.0-beta → ws@8.23.1`.
- A clean `npm ci` and the enforced `npm audit` both passed; audit count is zero across all severities.
- The temporary CI workflow used to generate and verify the lockfile was removed from the final branch diff.
- The update is limited to Wrangler's dependency subtree; no direct application runtime dependency was changed.

### Latest complete CI result
Portfolio CI run `47972518290` on commit `3540e30d87ff99ee6da9b91c972d833d65e503d4` completed successfully on 8 December 2026:
- Dependency installation and security audit: passed, zero vulnerabilities.
- TypeScript typecheck: passed.
- Vitest: 73 tests passed across 5 test files, including the new copy guard.
- Production build, prerender and generated assets: passed.
- Lighthouse budgets: passed.
- Playwright: 115 tests passed.
- Deploy and production-URL verification steps were skipped because this was a pull-request run; no production deployment occurred.
- The browser run emitted expected local proxy connection-refused warnings for `/api/github/activity` while running without the Worker on port 8787; all 115 browser tests passed.

### Static design previews
- `design/shreyash-portfolio-combined-preview.html` and `design/shreyash-portfolio-parth-style-preview.html` are preserved as static review artifacts, not application routes or production UI.
- The combined preview had earlier checks recorded at 1440 px and 390 px in the original bundle's work log. The Parth-style preview did not have a recorded browser test.
- In this review, both files passed HTML parsing, duplicate-ID checks, and inline JavaScript syntax checks; neither loads external script assets or calls network APIs.
- Both previews display CDAC PG-DAC education. The current production data keeps that record hidden in `src/data/credentials.ts` until the exact institution/centre and qualification wording are confirmed against the résumé. Do not copy that row into the production site without owner confirmation.

### Remaining gates — do not skip
1. Native-speaker review of German, French, Hindi and Marathi copy.
2. Reconcile the 7 December 2026 scheduled production-browser failure against the deployed Cloudflare Worker revision. That run had 50 passes and 65 failures, while the current checked-in code's PR Playwright suite now passes 115/115. Deployment drift is plausible but not proven.
3. Owner review of the static design previews; they are not approved production designs merely because they are in the repository.
4. Confirm the pending education wording before showing CDAC publicly.

Keep PR #33 in draft until these remaining owner/release gates are resolved. Never deploy from this feature branch.
