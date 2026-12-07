# Agent prompt — public copy audit follow-up

Repository: `shreyashjagtap157/shreyash-portfolio`
Working branch: `fix/public-copy-audit`
Base: `main` at `0105e6ebcfc8886ea996b9b23cd0dad03656a6d2` (1 December 2026)

## Critical working constraints

- The owner has a separate local checkout based on the same 1 December `main` commit and is actively working there. Do not reset, rebase, clean, overwrite, or otherwise modify that checkout.
- Keep this work on `fix/public-copy-audit` and use a pull request. Do not merge to `main` or deploy until all required checks are green and the production-browser mismatch described below is understood.
- Never force-push, weaken `public/_headers`, expose secrets, or invent portfolio facts.
- Inspect the current repository and branch state before editing. Treat this prompt and the work log as handoff context, not as a replacement for live evidence.

## Changes carried by this branch

The original bundle branch `9ff6e9de` was four commits ahead of `main` and contained:
- Visitor-facing copy revisions for eight keys in each of `en`, `de`, `fr`, `hi`, and `mr`.
- `src/i18n/copy-guard.test.ts`, checking all locale JSON files for internal directive wording.
- Two static design previews, a handoff, this prompt, and a dated work log.

The copy changes retain the existing facts and project maturity boundaries. Do not turn specification-only or experimental work into implementation claims. New user-facing strings must retain locale-key parity across all five maintained locales. German, French, Hindi, and Marathi wording still needs native-speaker review.

The copy-guard test was corrected for this repository's ESM configuration: use `fileURLToPath(import.meta.url)` and `dirname(...)`, not CommonJS `__dirname`.

## Known repository and verification state

- Main at the base commit had a successful `Portfolio CI` run on 1 December 2026.
- A scheduled production-browser check on 7 December 2026 failed against the deployed Cloudflare Workers URL: 50 tests passed and 65 failed. Several failures could not find controls and project artwork that are present in the checked-in `main` source, including `.preferences-trigger` and `.project-art[data-art="omni"]`. This suggests deployment drift, but that is not yet proven. Compare the deployed site with the exact main build and inspect diagnostics before treating it as an application regression.
- The source bundle's dated log records 73 Vitest tests, typecheck, Vite build/prerender, bundle budget, and résumé generation as passing in its earlier environment. These results are historical evidence, not a substitute for running checks on the current branch.
- In this session, the full dependency install timed out in the sandbox, so the current Vitest/build suite was not run locally. GitHub PR CI is the next authoritative validation gate.
- The Open Graph PNG generation step was previously blocked by a browser-download limitation. Do not silently skip it or report the full build as passing.
- The two HTML previews are design references only; they are not wired into the React application and must not be treated as approved production UI.

## Required next steps

1. Inspect the current diff against `main`, confirm only intended locale copy and the regression test are present, and run JSON parsing, locale-key parity, and the copy-guard test.
2. Run `npm ci`, `npm run typecheck`, `npm run test:unit`, the full build/prerender/bundle checks, and Playwright. Record exact command output and environment versions.
3. Verify the 5-locale copy with native speakers before accepting the translations as final.
4. Investigate the 7 December production-browser failure separately from branch CI. Confirm the actual deployed asset revision; do not deploy as a shortcut.
5. Update `docs/work-log/2026-12-07.md` and `docs/HANDOFF_NEXT_AGENT_OUTPUT.md` with evidence, failures, blockers, and exact next actions.
6. Keep the PR open until branch CI is green and the owner has reviewed any remaining design or translation decisions.

## Content safeguards

Do not publish unconfirmed metrics, employer names, dates, profile URLs, education wording, paper metadata, or release claims. Pending items remain pending until verified by the owner or primary evidence. Preserve the distinction between verified implementation, prototypes, research, specifications, and roadmap targets.
