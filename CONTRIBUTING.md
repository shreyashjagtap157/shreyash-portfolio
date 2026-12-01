# Contributing

Thank you for helping improve this engineering portfolio. Useful contributions include accessibility findings, responsive-layout bugs, performance regressions, browser compatibility issues, documentation corrections and focused improvements to reusable components.

## Before opening an issue

- Check existing issues and recent pull requests.
- Include the page/route, browser and operating system, viewport size, reproduction steps and expected versus actual behavior.
- For accessibility findings, identify the relevant WCAG criterion where possible and provide keyboard or assistive-technology reproduction steps.
- Do not include personal data, private analytics, credentials or unredacted screenshots containing sensitive information.

## Development and validation

Use Node.js 22 or newer and Python 3 as described in the README.

```bash
npm ci
python3 -m pip install -r requirements.txt
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
```

Install the Playwright Chromium browser when required by the end-to-end and prerender workflows. Run production smoke and Lighthouse checks when the change affects deployment, routing, performance or rendered pages. Report exact commands and results; do not claim a check passed if it was not run.

## Design and content constraints

- Preserve the approved information architecture, semantic design tokens, theme behavior and accessibility requirements in `docs/DESIGN.md`.
- Keep project maturity and verification claims evidence-based.
- Do not add fabricated metrics, project capabilities, endorsements or credentials.
- Keep content changes consistent across localized dictionaries.
- Prefer semantic HTML, keyboard-operable controls, visible focus and reduced-motion support.
- Do not introduce a new UI framework or design system without a documented rationale.

## AI-assisted contributions

AI-assisted research, design, code, tests and documentation are permitted when disclosed. Contributors remain responsible for every submitted line and claim.

In the pull request description, state whether generative AI or coding agents were used, identify tools/models and versions where practical, describe the assisted areas, and summarize human review and independent validation. Contributors must understand and explain their changes, verify provenance and licence compatibility, run relevant tests, inspect security implications and respond personally to review feedback.

Do not submit autonomous bulk changes, unverified generated code, fabricated test evidence, secrets or material with unknown provenance. If no generative AI was used, say: "AI assistance: none."
