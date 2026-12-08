# Local continuation — portfolio repository

**Last reconciled:** 8 December 2026 (Asia/Kolkata)  
**Repository:** https://github.com/shreyashjagtap157/shreyash-portfolio  
**Working branch:** `fix/public-copy-audit`  
**Pull request:** [#33 — Audit visitor-facing copy across all locales](https://github.com/shreyashjagtap157/shreyash-portfolio/pull/33) — open, draft  
**Last application-code validation head:** `96eb2af0d8d9d05603b7820a8b365eb3e8b8210a`  
**Latest full-suite documentation head:** `dc058585255303ea68f8ea44750d1595079f4812`  
**Latest status-sync head at this snapshot:** `4a63baa4561022d6821bea847c265cc256028769`  
**Base:** `main` at `0105e6ebcfc8886ea996b9b23cd0dad03656a6d2` (1 December 2026)  
**Branch relationship at status-sync head `4a63baa`:** 16 commits ahead of `main`, 0 behind. This record is a dated snapshot; fetch and compare the live ref before local work, merging or rebasing.

> **Start here for the current task.** This document is the current operational handoff. Older handoffs and work logs are retained for history, but their older branch names, CI results, production assumptions and open-item lists are not the current state where they conflict with this document.

## 1. Current status at a glance

| Area | Current state |
|---|---|
| Remote branch | Pushed to `origin/fix/public-copy-audit` |
| PR #33 | Open draft; not merged |
| Main | Unchanged at the base SHA above |
| Local user checkout | Not accessed, reset, rebased, cleaned or overwritten |
| Locale copy | Eight keys updated consistently in all five locales |
| Locale parity | 337 keys in each of `en`, `de`, `fr`, `hi`, `mr` |
| Copy regression test | Added; ESM-safe path resolution |
| Cloudflare dependency tree | Refreshed to Wrangler 4.171.1 / Miniflare 5.20261203.0-beta / ws 8.23.1 |
| npm audit | 0 vulnerabilities in the final verified run |
| Full CI | Passed on `96eb2af0...`: typecheck, 73 unit tests, build, Lighthouse and 115 Playwright tests |
| Static design previews | Restored under `design/`; references only, not production routes |
| Production Worker | Confirmed stale relative to source CI; latest deployment is 11 November 2026 |
| Deployment secret | `CLOUDFLARE_API_TOKEN` absent during the 1 December main CI run; deploy and post-deploy checks skipped |
| Release decision | Keep PR draft until the owner reviews content/design and resolves deployment readiness |

The latest completed full-suite run recorded here is [47988865332](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/47988865332), on documentation-inclusive head `dc058585255303ea68f8ea44750d1595079f4812`. A further status-sync commit `4a63baa` was pushed afterwards; its CI run `47989266203` was triggered on that exact head. Fetch the live branch and Actions status before relying on a newer snapshot.

## 2. How to continue locally without losing existing work

The remote branch is already pushed. Use the existing repository clone; do not download the bundle again unless you need to repeat the historical branch audit.

### First inspect and preserve the local checkout

Run:

```bash
git status --short --branch
git branch --show-current
git log -1 --oneline --decorate
```

The user previously reported that their local work had been continuing from the `main` commit dated 1 December 2026. This handoff does not assume that checkout is clean or that it has no uncommitted work.

If the working tree contains changes, preserve them before switching. One option is:

```bash
git stash push --include-untracked -m "pre-portfolio-handoff local work"
git stash list
```

Do not discard or overwrite changes to make the branch switch convenient. Review the stash and restore it only when appropriate.

### Fetch and switch to the remote work branch

```bash
git fetch origin
git branch --show-current
git status --short --branch
```

If the local branch `fix/public-copy-audit` does not exist:

```bash
git switch --create fix/public-copy-audit --track origin/fix/public-copy-audit
```

If it already exists:

```bash
git switch fix/public-copy-audit
git pull --ff-only origin fix/public-copy-audit
```

Then confirm the expected state:

```bash
git status --short --branch
git rev-parse HEAD
git rev-parse origin/main
git rev-list --count origin/main..HEAD
git rev-list --count HEAD..origin/main
git diff --stat origin/main...HEAD
```

At the completed documentation-inclusive validation snapshot, the remote head was `dc058585255303ea68f8ea44750d1595079f4812`, 15 ahead / 0 behind `main`. If the branch has advanced since this document was written, use the fetched remote head and current CI rather than forcing the old SHA.

## 3. Local environment and validation

The repository declares Node.js 22 in CI. Use Node 22 and the committed npm lockfile.

```bash
npm ci
npm run typecheck
npm run test:unit
npm run build
```

For browser validation, install Chromium once if it is not present:

```bash
npx playwright install chromium
npm run test:e2e
```

For Lighthouse:

```bash
npm run test:lighthouse
```

Convenience command (typecheck + unit tests + full production build):

```bash
npm run check
```

The full build includes the asset preparation, TypeScript/Vite build, prerendering, Open Graph image generation, README screenshot generation, résumé generation, bundle-size checks and public-surface checks. Python 3 is required by résumé generation. Do not report a partial Vite-only build as the full production build.

Before changing or committing anything, inspect:

```bash
git status --short
git diff --check
git diff
```

Do not run destructive cleanup commands against the user's existing checkout. Do not force-push, rewrite history or merge the PR without the owner's release decision.

## 4. Implementation and fixes already pushed

The implementation detail is documented in [IMPLEMENTATION_AND_FIXES_2026-12-08.md](IMPLEMENTATION_AND_FIXES_2026-12-08.md). Summary:

1. Public-facing copy was rewritten in the five locale files. The changed keys are `a_2`, `a_4`, `a_5`, `case_helios_3`, `case_uep_3`, `case_kilo_1`, `case_kilo_3` and `contact_form_privacy`.
2. Added `src/i18n/copy-guard.test.ts`, which scans all locale JSON files and rejects selected internal directive phrases. The test resolves its locale directory relative to `import.meta.url` using `fileURLToPath`, compatible with this ESM package.
3. Replaced the vulnerable Wrangler dependency subtree in `package-lock.json`. Do not revert it to Wrangler 4.158.0 / Miniflare 5.20261104.0-beta / ws 8.21.0.
4. Restored the original agent prompt, handoff and both preview HTML files from the supplied bundle. The previews are static review artifacts under `design/`, not application pages.
5. Added documentation covering the work, evidence, live deployment gap and next tasks.

## 5. Final verified CI evidence

[Portfolio CI run 47988003304](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/47988003304) passed on the current branch head at that time:

| Gate | Result |
|---|---:|
| `npm ci` | Passed |
| Enforced `npm audit` | 0 vulnerabilities |
| TypeScript typecheck | Passed |
| Vitest | 73 / 73 across 5 files |
| Production build / prerender / generated assets | Passed |
| Lighthouse budgets | Passed |
| Playwright | 115 / 115 |
| Cloudflare deploy | Skipped (pull request event) |
| Production URL verification | Skipped (pull request event) |

The run does not constitute a production deployment or a production smoke test. The deployment steps are deliberately restricted to a successful push to `main`.

## 6. Production deployment finding — root cause verified

Read-only Cloudflare inspection found:

- Worker: `shreyash-portfolio`.
- Active deployment: `45541e4e-729c-4cea-94e1-a958fd0cfd6c`.
- Active Worker version: `47a3bb11-5080-4039-9df9-346c677dd6d0`, version #29.
- Deployment created: **11 November 2026 at 13:22:54 UTC**.
- No later deployment appears in the Worker's deployment history inspected on 8 December.

The successful 1 December main CI run [46598964867](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/46598964867) explicitly skipped deployment because the GitHub Actions secret `CLOUDFLARE_API_TOKEN` was empty/not configured. Its production URL verification step was skipped as well.

The scheduled production-browser run [47825685838](https://github.com/shreyashjagtap157/shreyash-portfolio/actions/runs/47825685838) on 7 December reported 50 passed and 65 failed against the production Worker. Its failures include missing source-level UI such as reader preferences, education timeline, system-explorer tabs and project artwork. The branch's local browser suite passes 115/115. The stale Worker and skipped 1 December deploy explain the mismatch; the precise source commit represented by deployed version #29 has not been established.

No Worker settings, secrets, deployed versions or production assets were modified during this task.

## 7. Content and design caveats

- German, French, Hindi and Marathi require native-speaker review. Passing locale-key parity and the copy guard do not prove translation quality.
- The wording in `case_helios_3` says the public README is being aligned with a perception-only boundary. Verify that statement remains accurate before publishing.
- `src/data/credentials.ts` keeps the CDAC PG-DAC record at `visible: false` pending confirmation of the exact institution/centre and qualification wording against the résumé.
- Both restored design previews display CDAC PG-DAC. Their README warns that this portion is provisional; do not copy it into production without confirming the wording.
- `design/shreyash-portfolio-combined-preview.html` has historical browser checks recorded at 1440 px and 390 px in the supplied bundle work log. `design/shreyash-portfolio-parth-style-preview.html` has no recorded browser test. Both passed HTML parsing, duplicate-ID checks and inline JavaScript syntax checks during this review.
- Static preview files are not wired into Vite, React routes or the production build.

## 8. What must happen next

See [NEXT_STEPS.md](NEXT_STEPS.md) for the ordered, checkable plan. The immediate sequence is:

1. Switch to the pushed branch locally after preserving local changes.
2. Read the implementation/fix report and review the complete diff against `main`.
3. Perform native-speaker review of all four translated locales, including meaning and tone—not only grammar.
4. Confirm the pending CDAC wording; keep it hidden until confirmed.
5. Review both static design previews and decide whether either concept should influence the production design.
6. Resolve the GitHub Actions Cloudflare deploy secret through repository settings, without placing credentials in source control or documents.
7. Reconcile deployment readiness and production smoke checks before merging. Keep PR #33 draft until the owner explicitly approves.

## 9. Safety and ownership boundaries

- The owner's local checkout was not accessed or modified by the remote work.
- `main` was not changed; all implementation changes are on `fix/public-copy-audit`.
- PR #33 remains open and draft.
- No production deployment occurred.
- Never put API tokens, Resend keys, private contact information or other secrets into docs, commits, logs or browser code.
- Follow `docs/DEPLOYMENT.md` for the existing workflow and Worker configuration; verify current secrets without reading or exposing their values.
