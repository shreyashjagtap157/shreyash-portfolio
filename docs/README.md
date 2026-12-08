# Portfolio documentation index

**Current operational state:** [Local continuation handoff](LOCAL_CONTINUATION.md)  
**Last reconciled:** 8 December 2026 (Asia/Kolkata)

## Start here

1. [LOCAL_CONTINUATION.md](LOCAL_CONTINUATION.md) — current remote branch, PR state, exact local checkout commands, environment, validation and production findings.
2. [NEXT_STEPS.md](NEXT_STEPS.md) — ordered local continuation, owner review and release plan with acceptance criteria.
3. [IMPLEMENTATION_AND_FIXES_2026-12-08.md](IMPLEMENTATION_AND_FIXES_2026-12-08.md) — precise record of the locale rewrite, copy regression test, ESM fix, lockfile security remediation, restored bundle assets, branch audit and CI/deployment evidence.

## Canonical / reference documents

- [PORTFOLIO_HANDOFF.md](PORTFOLIO_HANDOFF.md) — canonical long-form project requirements and prior project history. Its original last-reconciled date is 29 November 2026; read its current-status addendum first.
- [DESIGN.md](DESIGN.md) — approved product/design requirements and engineering rules.
- [DEPLOYMENT.md](DEPLOYMENT.md) — production target, release workflow, required secrets and current verified deployment snapshot.
- [DETAILS.md](DETAILS.md) — detailed project and portfolio context.
- [PROJECT_EVIDENCE_REGISTER.md](PROJECT_EVIDENCE_REGISTER.md) — evidence register; inspect current linked repositories and commits before extending project claims.
- [READER_EXPERIENCE.md](READER_EXPERIENCE.md) — reader mode and accessibility details.
- [AGENT_PROMPT.md](AGENT_PROMPT.md) — long-form prompt for a continuing implementation agent; latest operational note is at its beginning.
- [HANDOFF_NEXT_AGENT.md](HANDOFF_NEXT_AGENT.md) — historic foundation handoff with a current pointer at its beginning.
- [HANDOFF_NEXT_AGENT_OUTPUT.md](HANDOFF_NEXT_AGENT_OUTPUT.md) — restored handoff artifact from the supplied bundle; use the latest status appendendum and this index to reconcile it.
- [DESIGN.md](DESIGN.md) and [design/README.md](../design/README.md) — production design system rules vs. static concepts (different scopes).

## Work logs

- [2026-12-07](work-log/2026-12-07.md) — bundle branch audit, initial copy changes, first validation and CI/security blocker.
- [2026-12-08](work-log/2026-12-08.md) — dependency remediation, final CI, restored bundle files and verified production deployment gap.

## Source-of-truth order

For current operational work, use:
1. Live source tree, current remote branch/main and exact current GitHub Actions runs.
2. [LOCAL_CONTINUATION.md](LOCAL_CONTINUATION.md) and [NEXT_STEPS.md](NEXT_STEPS.md) for this handoff's reconciled branch and next actions.
3. The detailed implementation report and dated work logs for historical evidence.
4. Older handoffs for historical requirements/context only; don't treat an old baseline or stale TODO as current without re-verifying.
