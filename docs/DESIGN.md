# Portfolio design and engineering rules

## Product intent

Present Shreyash Satish Jagtap as an engineer focused on backend systems, programming-language design, systems engineering, symbolic computing, and AI-agent platforms. The interface should be technically literate, restrained, responsive, and honest about project maturity.

## Information architecture

1. Name and city-level location.
2. Sticky section navigation with horizontal scrolling and a visible scrollbar on narrow screens.
3. Theme, language, and density controls.
4. Hero with a concise engineering summary.
5. Selected work with status, tags, hash-routed detail pages, and repository links.
6. Omni case study, technical focus, and engineering approach.
7. GitHub contribution calendar and latest public pushes.
8. Experience, education, contact, and résumé.

The selected-work inventory must contain no duplicate project IDs or repository slugs. The filter buttons, project routes, theme/language/density controls, refresh action, and navigation links must all perform real actions.

## Themes and density

- Void: dark terminal/grid, JetBrains Mono, cyan accent.
- Orbital: dark celestial layout, Sora, violet/cyan accents.
- Blueprint: light drafting surface, IBM Plex Sans/Mono, navy/red accents.
- Aurora: dark layered surfaces, Manrope, teal/violet accents.

Density modes: compact, comfortable, spacious. Theme and density state are independent and persisted locally.

## Interaction and accessibility

- Semantic project articles with separate anchors and no nested interactive controls.
- Category filters update the visible project list and counts.
- Project detail uses real hash navigation so a project can be linked and browser Back/Forward works.
- Dropdowns support arrows, Home, End, Enter, Escape, click-outside, searchable filtering, safe empty states, and focus restoration.
- Horizontal navigation remains keyboard focusable, scrollable, and visibly styled.
- RTL direction is enabled for Arabic, Hebrew, Persian, and Urdu.
- Visible focus, skip link, sufficient touch targets, sensible focus order, and reduced-motion support.
- Theme transitions degrade gracefully where View Transitions are unsupported.
- No inline event handlers or dynamic HTML injection.

## Localization

English, Hindi, Marathi, German, and French are manually maintained. Every user-facing string must exist in all five locale JSON files, except personal/project names and technology labels. The locale key sets are verified by Vitest. Browser translation is optional and must degrade gracefully.

## GitHub activity architecture

The UI requests same-origin `/api/github/activity`. The Cloudflare Worker fetches GitHub's publicly rendered profile contribution fragment and the public user Atom timeline (`https://github.com/<username>.atom`), extracts dated contribution levels and the calendar summary, filters Atom entries to push events only, validates/sanitizes the data, and returns normalized JSON. Important privacy distinction: if the profile owner's **Private contributions** setting is enabled, GitHub's public calendar includes anonymized daily counts from private/internal repositories. The Worker stores only the calendar's dates, intensity levels, and summary; it does not fetch private repository names or private event details. The recent-push feed retains only push entries from GitHub's public user timeline; other timeline activity types are ignored. Do not describe the combined feed as strictly public-repository-only unless the profile setting is disabled. See [GitHub's profile contributions reference](https://docs.github.com/en/account-and-profile/reference/profile-contributions-reference).

- Store the last fully refreshed result in Cloudflare KV for up to six hours; partial or failed refreshes must never overwrite it.
- Consider activity fresh for five minutes.
- Use the last successful payload as a visibly marked stale fallback when an upstream source fails.
- Use an eight-second timeout for GitHub requests.
- Throttle all automatic and manual upstream refresh attempts to one request per minute per Worker KV view; do not repeatedly retry GitHub on every visitor request while the cache is stale.
- Handle partial, empty, malformed, rate-limited, and unavailable upstream responses without fabricated data.
- No client-side GitHub token or external contribution-image/chart service.

## Security and privacy

- Use a shared one-minute KV refresh-attempt marker for both automatic and manual refreshes. Read and write this marker for every upstream attempt, including failed attempts, while keeping `updatedAt` tied only to successful data. KV is eventually consistent, so the cooldown is best-effort rather than a globally atomic lock. If KV is unavailable, the Worker degrades to upstream fetching without a persistent cross-request cooldown.
- Browser JavaScript connects only to the portfolio's same origin. GitHub API and HTML requests originate from the Worker.
- Keep user preferences in browser storage only.
- Display Pune, Maharashtra, India; never a street address.
- Fonts are bundled locally.
- CSP, Referrer-Policy, X-Content-Type-Options, and Permissions-Policy are configured in `public/_headers`.
- Keep CSP restrictive; avoid inline scripts/styles, dynamic HTML injection, and unnecessary external runtime dependencies.

## Verification

CI must run typecheck, unit tests, production build, and Playwright browser tests. Cover the complete 4 themes × 3 densities × 4 viewport matrix, dropdown keyboard behavior, language switching, RTL, navigation scrolling, project filtering/routing, GitHub activity success/partial/stale/failure/refresh states, duplicate IDs, and nested interactive elements.

A Lighthouse report is evidence only for the exact deployed build, URL, device profile, and timestamp used to generate it. Do not preserve stale scores as current claims.

## Hosting

Production hosting is Cloudflare Workers Static Assets using the existing free `workers.dev` hostname. Custom domains are optional. Do not deploy this portfolio to another hosting provider.


## Audience-adaptive reading experience (approved direction — 2026-11-11)

The portfolio has a **balanced default audience**: hiring managers/recruiters, engineers, and research-oriented readers should all be able to understand the same body of work through a reading style they choose. Do not create separate websites or contradictory copies.

Introduce a persistent, user-controlled reading lens with four choices:

- **Balanced (default):** concise orientation followed by accessible technical and research depth. Nothing important is hidden.
- **Overview:** prioritize role, contribution, problem solved, project maturity, practical relevance, and résumé/contact routes. Intended to be approachable to hiring managers and recruiters without inventing business outcomes or impact metrics.
- **Engineering:** prioritize architecture, components, interfaces, implementation decisions, technologies, tests, CI, reproducibility, and known engineering limitations.
- **Research:** prioritize problem framing, assumptions, specifications, design alternatives, methods, evidence, unresolved questions, and future research.

Reading lenses may adjust emphasis, ordering, summary length and progressive disclosure. They must never change project facts, suppress maturity/qualification warnings, imply that a planned capability is implemented, or remove access to the full content. Every project must keep a common set of verified facts and provenance, with lens-specific presentation blocks layered on top.

Use an explicitly labeled accessible control; do not infer a visitor's profession or profile. Persist the choice locally (versioned preference key) only, with a clear way to return to Balanced. No account, remote profile, analytics, or audience tracking is permitted. All visible labels and instructions must be translated in the five built-in locales. The default experience must remain useful when browser storage is unavailable.

## Easter eggs and playful interactions

Small, optional discoveries are approved as part of the portfolio personality. They must be technically relevant, polished and secondary to the professional content.

Preferred direction:
- A small, accessible portfolio terminal/console with a fixed set of harmless, prewritten commands and project/engineering-themed responses. It is an interface simulation, not a real shell: it must not execute arbitrary input, access files, run commands, make network requests or expose secrets.
- Optional project-specific discoveries (for example, a small project constellation, hidden engineering-principles note, or a playful but factual Omni status response).
- An optional keyboard shortcut may complement a visible touch-accessible entry point; keyboard discovery must not be the only way to reach an easter egg.

Easter eggs must never obscure navigation, launch automatically, block the page, play surprise audio, require a particular theme, or be required to learn important facts. All dialogs need keyboard and touch operation, sensible focus management, Escape dismissal, screen-reader labels, and reduced-motion support. Easter eggs must not use trackers, hidden network calls, deceptive fake status, or fabricated project achievements. A joke command must visibly be a joke and must not resemble an actual system operation.

## Verification requirements for reading lenses and easter eggs

- Verify Balanced is the initial default and persists only as a local preference.
- Verify all four lenses on desktop and mobile, with keyboard and touch, and with storage unavailable.
- Verify lens switching does not alter the URL, project maturity, source links, factual content or browser history.
- Verify each lens is understandable and complete in English, German, French, Hindi and Marathi; locale-key parity is necessary but manual language review is still required.
- Verify technical and research details remain reachable in Overview mode, even when collapsed.
- Verify every easter egg has a visible, accessible discovery path; test keyboard shortcut behavior separately.
- Verify no arbitrary code or commands can be executed; no network/storage side effects beyond an explicitly documented local preference.
- Verify focus return, Escape behavior, reduced motion, RTL where applicable, and no viewport overflow.

## Professional identity and hero introduction (approved direction — 2026-11-29)

- The canonical professional identity is sourced from `src/data/profile.ts`: Shreyash Satish Jagtap and its existing professional links. Do not duplicate identity constants in UI components or substitute a gaming handle.
- `public/logo-profile.png` is an existing visual asset candidate. Inspect the actual image before deciding whether it belongs in the hero; its filename alone does not establish that it is a portrait or appropriate introduction image.
- The hero should introduce the engineer through identity, concise positioning, Pune at city level, evidence-backed engineering domains, and a coherent visual/interactive element. The visual should reinforce the identity and technical focus without overpowering the introduction.
- Keep the existing hero evidence-led: the current implementation includes domain chips, work/résumé actions, three statistics and `HeroExplorer`. Verify every statistic against current primary evidence before publishing.
- Do not expose a phone number or invent a personal image, biography, achievements, title or professional identifier.

## Engineering methodology (approved core design requirement — 2026-11-29)

The engineering methodology is a permanent, first-class part of the portfolio's information architecture and visual design. It must be integrated into the main page and linked to real project evidence.

Canonical delivery loop:

1. **Specify** — frame the problem, constraints, requirements, architecture decisions and testable acceptance criteria. Output: specification and acceptance checklist.
2. **Build** — implement in bounded, reviewable milestones; preserve decisions and repository history. Output: working implementation and focused commits.
3. **Verify** — run relevant tests, static analysis, builds, security checks, CI and deployment/smoke checks where applicable. Output: dated evidence with exact scope and result.
4. **Report** — state completed scope, maturity, evidence, limitations, blockers and next actions. Output: honest status record and continuation handoff.

Present this as an accessible responsive four-stage stepper or equivalent. Each stage must communicate its purpose and tangible output. Verification must show that failed checks can send work back to specification/build; the loop is iterative, not a false promise of a one-way linear process.

Connect stages to actual specifications, commits, tests, CI runs, deployment checks and evidence registers. Never fabricate live status or imply a live integration when displaying static illustrative data. The sequence must remain understandable without animation or interaction.

Density behavior: Compact shows all four stages and concise outputs; Comfortable adds explanations and examples; Detailed adds acceptance criteria, evidence, limitations and decision records. No stage or maturity/status may be hidden. Support all themes, five UI locales, responsive viewports, keyboard/touch operation, visible focus, reduced motion and WCAG AA contrast.

Use restrained motion only (transform, opacity or clip-path), and ensure motion never carries essential meaning. This approved methodology must remain consistent with the 'How I build' section, case studies and project evidence register.
## Project detail cards and destination links (approved direction — 2026-11-29)

Project cards are navigational entry points, not inert promotional tiles. Preserve the existing semantic project article and hash-routed detail infrastructure; extend it rather than creating nested interactive controls or a competing routing model.

- Activating a project card's primary title/summary area opens the complete project detail view using the existing real hash route. Browser Back/Forward, direct links, focus placement, and return-to-list behavior must work.
- The expanded detail view must provide a useful case study: purpose/problem, user contribution and role, constraints, architecture, key decisions/trade-offs, implementation scope, technologies, maturity, evidence, limitations, next milestones, and related research where verified.
- Provide distinct, clearly labeled destination actions for the live project/demo (only if one exists), source repository, documentation/specification, issue or release, and related paper. Omit unavailable destinations rather than rendering dead or guessed links.
- Do not make the entire card a single click target if it contains separate destination actions. Use separate semantic anchors with distinct accessible names; never nest anchors/buttons or put interactive controls inside another interactive element.
- Use project-specific visual assets or precise technical SVG diagrams that communicate the actual architecture/workflow. Do not use generic stock imagery, generated cyberpunk/dashboard mockups, unrelated decorative pictures, or the previous assistant-generated portfolio reference images. Those images are explicitly rejected as design direction and must not be treated as assets or implementation references.
- Each project visual must have a defined purpose, consistent aspect ratio/crop, responsive sizing, descriptive alt text when informative, and empty alt text when purely decorative. Use local optimized assets or authored SVG/CSS diagrams; avoid remote image hotlinks and unnecessary third-party image services.
- Visuals must be restrained and content-led: typography, hierarchy, whitespace, layout, and evidence carry the design. Avoid excessive glow, glassmorphism, neon decoration, dense grids, fake terminal motifs, and animation that competes with reading.

## Professional profile links and iconography (approved direction — 2026-11-29)

Create a dedicated, reusable professional-links model and presentation component. Use the canonical identity/profile data rather than duplicating URLs in components.

Verified profile destinations currently in src/data/profile.ts:
- GitHub: https://github.com/shreyashjagtap157
- LinkedIn: https://www.linkedin.com/in/shreyash-jagtap-48a359356/

Requested additional destinations:
- HackerRank: include when the user supplies or confirms the exact profile URL.
- Rootcode: include when the user supplies or confirms the exact profile URL and the intended service/profile destination.
- Other professional destinations may be added from confirmed URLs only.

Every profile link should have a recognizable, consistent local brand icon or an accessible text label. Prefer bundled SVG brand marks from a vetted icon set or small authored SVG assets; do not fetch logos at runtime, use emoji as brand marks, or depend on external image hosts. Provide visible text/accessible names so icon-only links are never ambiguous. External links must use safe target/rel behavior, clear focus states, and appropriate link purpose.

Project destination links and professional profile links are different concepts and must remain distinct in the data model and UI. Do not use profile icons as substitutes for project action labels.

## Front-end design system and semantic token architecture (approved direction — 2026-11-29)

Use a modern, semantic, token-driven front-end architecture as the implementation template. This means a maintainable design system—not a visual imitation of a generated mockup or a fashionable effects stack.

- Foundation tokens: semantic color roles, typography, spacing, sizing, radii, borders, elevation, layering, focus, motion and breakpoints.
- Theme tokens: map each of the four existing themes onto the same semantic roles. Components must consume semantic tokens, not theme-specific hardcoded colors.
- Layout tokens: content widths, grids, section spacing, card spacing, responsive breakpoints and density scales.
- Component tokens: navigation, buttons, inputs, cards, project details, timeline, settings, badges, icons and dialogs.
- State tokens: hover, focus-visible, active, selected, disabled, invalid, loading and success states.
- Motion tokens: duration, easing, distance and reduced-motion behavior. Motion must be purposeful, bounded, and never required to understand content.
- Semantic HTML and accessible names are mandatory. Use landmarks, headings in logical order, articles for project entries, lists for collections, buttons for state changes, and anchors for navigation.
- Prefer CSS custom properties and typed design-token definitions with one source of truth. Validate token references and theme completeness. Avoid arbitrary one-off values unless documented as a deliberate exception.
- Keep components composable and scoped; avoid global selectors that leak styles, duplicated component variants, unnecessary dependencies, and runtime-generated styles.
- Preserve all current themes, five locales, reading lenses, density modes, responsive behavior, reduced motion and accessibility requirements.

## Visual direction correction (explicit user rejection — 2026-11-29)

The previously generated portfolio concept images are rejected by the user as visually distracting and unsuitable. Do not reuse, reproduce, or treat them as design references. Do not add generated images merely to fill empty space. The design direction is a refined, contemporary, semantic front-end system with disciplined typography, deliberate whitespace, restrained color, coherent component geometry, clear information hierarchy, and project visuals that explain real engineering work.
