# Static portfolio design previews

These files are retained from the supplied `shreyash-portfolio.bundle` as reviewable design artifacts:

- `shreyash-portfolio-combined-preview.html` — five-theme concept with a 3D hero and expanded content sections.
- `shreyash-portfolio-parth-style-preview.html` — compact dark layout concept using the requested reference portfolio's information architecture as inspiration, not its copy.

## Important scope

- These are standalone HTML mockups. They are not imported by Vite, not routed by React, and not part of the production build.
- They are not approval that either design should replace the live application. The live source tree, design specification and owner feedback remain authoritative.
- The combined preview's earlier work log records browser checks at 1440 px and 390 px. The Parth-style preview did not have a recorded browser test.
- During the 8 December review, both files passed HTML parsing, duplicate-ID checks and inline JavaScript syntax checks. Each has one inline script; neither loads external script files or calls network APIs.

## Content caveat

Both previews show a CDAC PG-DAC education row. The production data file `src/data/credentials.ts` previously kept that record hidden pending wording confirmation. On 8 December 2026 the owner explicitly authorized publishing it using the preview wording ("Post Graduate Diploma in Advanced Computing · completed 2024"); the record is now `visible: true`. This is an owner decision, not a claim that the résumé confirms it — the résumé contains no CDAC entry.

Other claims, dates, project status labels and links in these static previews must also be checked against the current source data before any reuse. In particular, keep project maturity accurate and do not turn specification-only or experimental work into an implementation claim.
