# Madestays Flagship Submission Plan

Last reviewed: 16 July 2026

## North star

Build the smallest version of this dashboard that feels ready to put in front of a luxury homeowner: calm, trustworthy, actionable, resilient, and easy to explain in a live interview.

"Flagship" does not mean more features. For this exercise it means unusually strong judgement across five areas:

1. The owner can understand portfolio readiness and required actions immediately.
2. Every awkward dataset case has a deliberate outcome.
3. The React and TypeScript are easy to trace and modify.
4. Accessibility, responsiveness, and failure states are part of the design.
5. The repository and walkthrough make the engineering decisions credible.

## What the brief actually rewards

The supplied brief is explicit about its priorities:

- Small and polished is preferred over large and rushed.
- This is primarily a design and React task; the backend is intentionally trivial.
- They are assessing hierarchy, spacing, typography, colour, and guidance toward what matters.
- Loading, empty results, and awkward content are required product states.
- Small libraries are acceptable only when they earn their place.
- The follow-up includes a code walkthrough and a small live change.

The winning strategy is therefore depth over breadth. A reviewer should see a premium dashboard first, then discover that the data handling and interaction details are equally considered.

## Product and brand research

Madestays describes its owner proposition as a premium management service that gives homeowners more income, freedom, and control. It also emphasizes exceptional homes, professional reliability, and attention to detail. Source: [Madestays - List Your Home](https://madestays.com/list-your-home).

The current Madestays owner-facing website uses a warm near-white canvas, dark ink or navy text, a high-contrast editorial display face, a clean sans-serif body face, restrained controls, and generous spacing. The dashboard should borrow those brand signals without copying the marketing-page layout. An operational product still needs stronger density, scanability, and obvious state.

Product translation:

- **Control:** make status, progress, deadlines, and owner actions explicit.
- **Trust:** avoid invented data, surprising interactions, and ambiguous labels.
- **Premium:** use disciplined typography, alignment, imagery, and spacing rather than decoration.
- **Professional:** make errors, empty results, keyboard use, and mobile layouts feel intentional.
- **Attention to detail:** ensure the strange records are the strongest parts of the demo, not exceptions hidden from view.

## Current implementation assessment

### What is already strong

- All seven properties are visible and filterable by a derived property status.
- The portfolio summary communicates overall completion, live properties, action-required properties, and passed targets.
- Expected checklist definitions control order and fill missing property steps.
- Unknown step statuses remain visible with a neutral treatment.
- Blank and failed images use an intentional fallback.
- Dates are parsed strictly and invalid dates have a safe label.
- Long names wrap or clamp without breaking the layout.
- The server-side data boundary validates the JSON and sends a presentation-ready view model to the client.
- Business calculations are outside React components and are computed once.
- Suspense, a loading skeleton, an error boundary, and an empty state are present.
- The detail drawer supports Escape, trapped focus, focus restoration, and mobile full width.
- Desktop and mobile browser smoke checks currently pass without horizontal page overflow.

### Submission-critical gaps

These should be fixed before further visual experimentation.

1. **Add real automated tests.** There are no test files. The pure data layer is the most distinctive engineering work and should have focused tests for every supplied edge case.
2. **Restore the official Next.js lint rules.** The current ESLint file imports `@eslint/js` and `typescript-eslint` without declaring them as direct dependencies, while the installed `eslint-config-next` is not used. Next recommends `eslint-config-next/core-web-vitals` plus its TypeScript config. Source: [Next.js ESLint configuration](https://nextjs.org/docs/app/api-reference/config/eslint).
3. **Correct the filter semantics.** The filters are exposed as ARIA tabs but do not implement tab keyboard behaviour such as arrow navigation and roving focus. The simpler, more accurate pattern here is ordinary buttons with `aria-pressed`. Source: [WAI-ARIA Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).
4. **Complete the AI evidence.** At audit time, `ai-sessions/` contains explanatory documentation but no actual transcript or session link. The brief explicitly asks for relevant transcripts and review/redaction before submission.
5. **Make the README fully submission-ready.** It should name the Codex skills or workflows used, explain the deliberate loading architecture, link the planning and quality documents, and avoid claiming artifacts that are not present.
6. **Clean package state.** `npm ls` currently reports an extraneous package and the lint imports are not direct dependencies. A fresh `npm ci` in a clean clone must be the final package-health test.

### Highest-value product polish

1. **Align the visual tokens to Madestays.** Move from the current green-led interpretation toward warm off-white, ink or navy, muted stone, and one restrained brass or clay accent. Keep status colours functional and secondary.
2. **Refine typography.** Use a licensed, self-hosted or framework-managed display serif paired with a clean sans-serif. Avoid relying on a Times New Roman fallback, which reads less intentional than the company site.
3. **Use a wordmark-led header.** Replace the invented building mark with a restrained text wordmark and an "Owner" product label. No unofficial logo asset is needed.
4. **Tighten the first viewport.** Preserve the useful summary but ensure at least the property section heading and filter controls are comfortably visible on common laptop heights.
5. **Improve action language.** Keep the cards concise, but make action-required cards feel immediately actionable. Do not expose full notes on cards or duplicate the drawer.
6. **Review modal semantics.** The current custom drawer implements focus management well. Confirm the background is effectively inert for assistive technology, and remove unnecessary description wiring if it produces a long announcement. Source: [WAI-ARIA Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

## Architecture direction

The current server/client split is sound and follows the Next.js principle of keeping data work on the server while limiting client code to interaction state. Source: [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components).

```mermaid
flowchart LR
    A["onboarding-data.json"] --> B["Server repository"]
    B --> C["Zod boundary validation"]
    C --> D["Domain normalization"]
    D --> E["Dashboard view model"]
    E --> F["Client dashboard"]
    F --> G["Status filters"]
    F --> H["Property cards"]
    F --> I["Detail drawer"]
```

### Decisions to keep

- Keep `onboardingStepDefinitions` as the checklist source of truth.
- Keep unknown step statuses as strings and style them neutrally.
- Keep derived property statuses as a small union type.
- Keep calculations in pure functions.
- Keep the server-only repository and serializable view model.
- Keep local React state for filters and drawer selection.
- Keep CSS Modules and global design tokens.
- Keep `next/image` with explicit responsive `sizes`; it provides responsive formats, lazy loading, and layout stability. Source: [Next.js Image Optimization](https://nextjs.org/docs/app/getting-started/images).

### Decisions to document clearly

- Zod is justified as a single runtime boundary for malformed JSON, duplicate root identifiers, invalid image URLs, and defaults. It should not leak into components.
- The forced dynamic route and short server delay exist only to demonstrate a real streamed loading state for the exercise. In a production product, real I/O would replace the artificial delay.
- Priority sorting is a product assumption: needs-attention items first, then target date within a status.
- Passed targets are informational and do not change the property-status derivation specified by the checklist.

### Do not add

- Authentication, API routes, a database, or editing workflows.
- Charts that repeat information already visible in counts and progress bars.
- Search for a seven-property dataset.
- Dark mode, maps, notifications, messaging, or settings.
- Invented owner notes, estimated revenue, or occupancy data.
- A global state library, large component library, or animation framework.
- A second detail route unless the drawer becomes demonstrably unusable.

## Execution plan

### Phase 1: engineering credibility

Goal: remove repository and semantic weaknesses before changing the look.

- Replace the custom lint stack with the official Next.js Core Web Vitals and TypeScript flat configs.
- Remove extraneous package state and verify a clean `npm ci`.
- Add Vitest tests for domain normalization, status derivation, totals, dates, and schema failures.
- Change filter controls back to pressed buttons, or fully implement the WAI tab keyboard pattern. Pressed buttons are preferred because they are filters, not document tabs.
- Add one focused interaction test only if it remains easy to explain.

Exit criteria:

- `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build`, and `npm audit --omit=dev` pass.
- Every supplied awkward record is represented in a named test.
- No direct imports rely on undeclared packages.

### Phase 2: brand-aligned visual refinement

Goal: make the product recognizably compatible with Madestays while retaining dashboard usability.

- Replace the global colour tokens and audit all status contrast pairings.
- Introduce a deliberate display/body type pair with a reliable fallback strategy.
- Simplify the header wordmark and owner identity.
- Reduce first-viewport vertical space where it delays access to the portfolio.
- Rebalance summary emphasis so readiness and owner action remain the primary signals.
- Review card rhythm at 360, 390, 768, 1024, and 1440 pixel widths.
- Keep supplied image URLs unchanged; the brief says to treat placeholders as real photos.

Exit criteria:

- No layout shift from images or dynamic labels.
- No clipped title, date, badge, button, or filter text.
- The interface remains operational rather than becoming a marketing page.
- Colour is never the only status signal.

### Phase 3: accessibility, performance, and resilience

Goal: prove the finish rather than relying on visual confidence.

- Run an automated axe smoke check on the dashboard and open drawer, then manually verify keyboard behaviour. Playwright recommends combining automated accessibility scans with manual assessment. Source: [Playwright Accessibility Testing](https://playwright.dev/docs/accessibility-testing).
- Verify focus order, visible focus, Escape, focus restoration, overlay close, body scroll restoration, and reduced motion.
- Run Lighthouse against a production build on desktop and mobile.
- Use Core Web Vitals targets as guardrails: LCP at or below 2.5 seconds, INP at or below 200 milliseconds, and CLS at or below 0.1. Source: [web.dev Core Web Vitals](https://web.dev/articles/vitals).
- Confirm image failures, empty properties, invalid dates, unknown statuses, and missing notes remain stable.

Exit criteria:

- Lighthouse targets: at least 95 for Accessibility and Best Practices, with no avoidable performance regression.
- Zero automated WCAG A/AA violations, followed by manual keyboard confirmation.
- No browser console errors during the primary workflow.

### Phase 4: submission and interview readiness

Goal: make the repository as convincing as the UI.

- Update the README with run instructions, assumptions, architecture tradeoffs, validation commands, AI tools and skills, and honest next steps.
- Export the relevant Codex transcript or add a reviewed session link. Redact unrelated and personal material.
- Ensure the AI documentation describes actual artifacts in the directory.
- Rehearse the walkthrough and live changes in [INTERVIEW_PLAYBOOK.md](./INTERVIEW_PLAYBOOK.md).
- Clone the public repository into a new directory and run `npm ci`, tests, and build from scratch.
- Check repository visibility in a signed-out browser.
- Send the repository link using the exact subject and recipients from the brief.

## Recommended calendar

The email requests submission by Sunday evening. Use the deadline as a ceiling and aim to submit by late Sunday afternoon so there is time to recover from a clean-clone or repository-access problem.

### Thursday 16 July

- Finish repository planning and freeze the current baseline.
- Correct lint and package hygiene.
- Add the focused domain test suite.
- Resolve filter semantics.

### Friday 17 July

- Apply the brand-aligned palette, typography, and header refinement.
- Tighten the first viewport and card action hierarchy.
- Re-test all responsive widths after visual changes.

### Saturday 18 July

- Run axe, keyboard, browser-console, and production Lighthouse passes.
- Fix only evidence-backed issues.
- Complete README architecture and AI-skill disclosure.
- Export and review the relevant AI transcript.

### Sunday 19 July

- Run the complete quality gate from a fresh clone.
- Rehearse the seven-minute walkthrough and two live changes.
- Confirm the public repository while signed out.
- Submit by approximately 17:00 Europe/London, leaving the evening as contingency.

## Priority order

If time becomes limited, stop in this order:

1. Submission evidence and clean-clone reproducibility.
2. Official lint configuration and automated domain tests.
3. Correct filter and drawer accessibility semantics.
4. Brand colour and typography refinement.
5. Performance and axe evidence.
6. Optional micro-polish.

Do not sacrifice the first four items for animation, additional views, or speculative features.

## Definition of flagship

The work is ready to submit when a reviewer can answer all of these questions with "yes":

- Can I understand which properties need me in under five seconds?
- Does every record look intentional, including the awkward ones?
- Does the UI feel compatible with a premium Madestays owner product?
- Can I use every workflow with a keyboard and on a phone?
- Are the important business rules protected by tests?
- Can the candidate explain the data flow and change it live?
- Can I clone, install, test, and build the repository without hidden local state?
- Is AI use documented honestly with the requested evidence?

## Research sources

- Supplied `Madestays Take-home Brief_ Owner Onboarding Dashboard.docx`
- [Madestays - List Your Home](https://madestays.com/list-your-home)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js ESLint configuration](https://nextjs.org/docs/app/api-reference/config/eslint)
- [Next.js Image Optimization](https://nextjs.org/docs/app/getting-started/images)
- [WAI-ARIA Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [WAI-ARIA Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- [web.dev Core Web Vitals](https://web.dev/articles/vitals)
- [Testing Library Guiding Principles](https://testing-library.com/docs/)
- [Playwright Accessibility Testing](https://playwright.dev/docs/accessibility-testing)
