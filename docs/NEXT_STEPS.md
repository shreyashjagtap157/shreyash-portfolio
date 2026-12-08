# Next steps — portfolio continuation

**Current branch:** `fix/public-copy-audit`  
**Current PR:** [#33](https://github.com/shreyashjagtap157/shreyash-portfolio/pull/33), open draft  
**Primary handoff:** [LOCAL_CONTINUATION.md](LOCAL_CONTINUATION.md)  
**Detailed changes:** [IMPLEMENTATION_AND_FIXES_2026-12-08.md](IMPLEMENTATION_AND_FIXES_2026-12-08.md)

This is an ordered plan. Do not skip an owner decision and silently convert it into an implementation assumption.

## P0 — Start locally and reconcile

### 1. Preserve local work and fetch the branch

**Action**
- Inspect `git status`, current branch and current HEAD.
- Preserve any local modifications and untracked work before changing branches.
- Fetch `origin`.
- Switch to or fast-forward the local `fix/public-copy-audit` branch.

**Acceptance**
- Local branch points to the latest remote `fix/public-copy-audit`.
- `git status` is clean or remaining local work is explicitly preserved.
- No reset, rebase, force-push or destructive clean operation was used.
- `main` remains unchanged.

Use the exact commands in [LOCAL_CONTINUATION.md](LOCAL_CONTINUATION.md).

### 2. Review the complete remote diff

**Action**
- Review all 14 files in the current PR plus any later doc-only continuation commit.
- Inspect the eight changed locale keys in each language.
- Review the `copy-guard.test.ts` regex list and ESM path logic.
- Review the new lockfile dependency subtree and ensure `package.json` did not gain unexpected direct dependencies.
- Inspect both static previews and `design/README.md`.

**Acceptance**
- No accidental changes or generated/binary payloads outside the intended scope.
- Public-facing statements remain factual and consistent with project maturity.
- No preview-only content is silently copied into the production React app.

### 3. Re-run local verification

**Action**
- Node.js 22.
- `npm ci`.
- `npm run typecheck`.
- `npm run test:unit`.
- `npm run build`.
- `npx playwright install chromium` if needed.
- `npm run test:e2e`.
- `npm run test:lighthouse`.

**Acceptance**
- All commands pass on the local branch.
- `npm audit` remains at zero vulnerabilities.
- `git status` shows no unintended generated changes.
- Save the exact commit, commands and results in a new dated work log.

## P1 — Content and design decisions

### 4. Native-speaker review for translations

**Review languages**
- German (`de.json`)
- French (`fr.json`)
- Hindi (`hi.json`)
- Marathi (`mr.json`)

**Scope**
- Eight modified keys: `a_2`, `a_4`, `a_5`, `case_helios_3`, `case_uep_3`, `case_kilo_1`, `case_kilo_3`, `contact_form_privacy`.
- Check technical terminology, nuance, grammar, politeness and visitor comprehension.
- Check that the changed copy does not read like an agent prompt or internal instruction.
- In particular, verify that `case_helios_3` accurately describes the current public README alignment status.

**Acceptance**
- Reviewer and review date recorded.
- Corrections applied consistently.
- All five locale files retain identical keys.
- Unit tests and browser locale coverage pass again.

Do not claim native-speaker review until it has actually happened.

### 5. Confirm CDAC education wording

**Source location:** `src/data/credentials.ts`.

The `cdac-pgdac` entry currently has `visible: false` and a pending note asking for exact institution/centre and qualification wording against the résumé.

**Acceptance**
- Owner confirms the exact wording.
- The wording is cross-checked against the résumé.
- Production data is updated only after confirmation.
- Unit, data and browser tests verify the intended visibility.

Until then, keep CDAC unpublished. Both HTML previews include a provisional CDAC row; their inclusion is not approval.

### 6. Review static design previews

Review:
- `design/shreyash-portfolio-combined-preview.html`
- `design/shreyash-portfolio-parth-style-preview.html`

Check visual hierarchy, mobile layout, interactions, factual consistency and fit with `docs/DESIGN.md`.

Evidence notes:
- Combined preview: original bundle work log records 1440 px and 390 px browser checks.
- Parth-style preview: no recorded browser test.
- Both were structurally inspected, but this is not equivalent to full application/browser acceptance.

**Acceptance**
- Owner's decision recorded: accept as reference, revise, or reject.
- Any selected design direction is translated into the production React implementation and tested; do not simply publish the standalone HTML mockup.

## P1 — Production delivery repair

### 7. Restore the deployment credential path

**Verified issue**
- 1 December main CI skipped Cloudflare deploy because `CLOUDFLARE_API_TOKEN` was not configured.
- Production Worker version #29 was deployed 11 November 2026.
- The 7 December production-browser smoke run recorded 50 passes and 65 failures.
- Current PR CI passes 115 local Playwright tests.

**Action**
- Repository owner provisions a narrowly scoped Cloudflare API token with permission to publish this Worker and its static assets.
- Add it as the GitHub Actions repository secret `CLOUDFLARE_API_TOKEN` using GitHub settings.
- Never paste the secret into ChatGPT, source files, docs, workflow literals, logs or commits.
- Inspect the existing workflow's requirements before choosing token permissions.

**Acceptance**
- Secret existence can be verified without exposing its value.
- A controlled push to `main` runs the deploy step rather than the warning step.
- The deploy action reports success for the intended commit.
- The post-deploy smoke workflow verifies homepage, social image, résumé and unknown API 404.
- Record deployment ID, deployed commit, URL verification and any rollback plan.

A PR event does not deploy. Do not try to deploy from `fix/public-copy-audit` as a shortcut.

### 8. Reconcile production before calling it current

**Action**
- After an explicitly authorized deployment from main, inspect the active Worker version and deployment timestamp.
- Run the scheduled production-browser smoke test against the production URL.
- Compare source-level and production test results.
- Investigate any missing control/section or asset before declaring production healthy.

**Acceptance**
- Deployed content corresponds to the intended main commit.
- Production browser suite passes.
- No hidden stale deployment or unexpected asset cache remains.
- Production URL checks all pass.

The current deployment history does not identify the exact Git commit behind version #29; do not invent one.

## P2 — Merge and release governance

### 9. Review PR #33 as an owner-approved change

**Action**
- Confirm translation, CDAC, design and CI/release gates.
- Inspect the latest PR diff and checks.
- Verify `main` has not advanced since the latest comparison.
- Merge only after explicit approval using the repository's normal merge policy.

**Acceptance**
- PR's base and head are reviewed.
- Required CI checks pass on the final PR head.
- Merge commit/squash SHA and resulting main SHA are recorded.
- No force-push or history rewrite.

### 10. Update the handoff after release

Update:
- `docs/LOCAL_CONTINUATION.md`
- `docs/NEXT_STEPS.md`
- `docs/PORTFOLIO_HANDOFF.md`
- `docs/DEPLOYMENT.md`
- `docs/work-log/YYYY-MM-DD.md`

Record the actual merge SHA, deploy ID, production smoke evidence, content approvals and new blockers. Keep historical logs intact rather than rewriting old evidence.

## Explicit do-not-do list

- Do not merge PR #33 simply because CI is green.
- Do not deploy directly from the feature branch.
- Do not reset, clean, overwrite or rebase the user's local checkout.
- Do not revert the patched Wrangler lockfile.
- CDAC PG-DAC was published on 8 December 2026 with owner-approved preview wording; the earlier "keep hidden until confirmed" gate is closed by that decision.
- Do not represent specification-only, candidate, prototype or alpha projects as production-qualified.
- Do not claim translated copy is approved without native-speaker review.
- Do not treat static design previews as production UI or as evidence of product functionality.
- Do not expose deployment secrets or private personal information.
