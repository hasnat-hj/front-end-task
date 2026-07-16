# Quality Gates

This checklist is the release contract for the take-home submission. A polished screenshot is not enough; each gate should have evidence.

## 1. Clean repository gate

- [ ] `git status --short` is empty before submission.
- [ ] All direct imports are declared in `dependencies` or `devDependencies`.
- [ ] `npm ls --depth=0` reports no extraneous or invalid packages.
- [ ] A fresh clone succeeds with `npm ci`.
- [ ] The repository contains no generated `.next` output, secrets, unrelated files, or personal transcript content.
- [ ] The public repository opens while signed out.
- [ ] README links and commands work from the repository root.

Required command set:

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test
npm run build
npm audit --omit=dev
```

## 2. Dataset behaviour gate

| Property | Dataset challenge | Expected evidence |
| --- | --- | --- |
| The Lansdowne Townhouse | Unordered steps and two owner actions | Ten steps shown in definition order; status is Needs attention; progress is 5/10 |
| Cadogan Gardens Residence | All steps complete | Status is Live; progress is 10/10; no owner actions |
| Mayfair Penthouse | One step in progress, none complete | Status is In progress; progress remains 0/10 |
| The Old Rectory | Long name and unknown `on_hold` status | Card clamps safely; drawer wraps fully; `On Hold` uses a neutral badge |
| Porthcurno Cliff House | Blank image and passed target | Intentional image fallback; Needs attention; passed-target label is visible |
| Eaton Square Apartment | Action-required step without a note | Status remains Action required; no note or reason is invented |
| Kingsgate Mews House | Empty supplied checklist | Status is Not started; progress is 0/10; drawer creates all ten expected steps |

Pure utility tests should also cover:

- [ ] Missing definitions result in a safe zero-total percentage.
- [ ] Definitions are sorted by `order` without mutating the input.
- [ ] Missing supplied steps become `not_started`.
- [ ] Unknown statuses do not change the property-level rules unexpectedly.
- [ ] Duplicate root property and definition IDs fail validation clearly.
- [ ] Invalid image URLs become the image fallback.
- [ ] Invalid and impossible ISO dates display `Date to be confirmed`.
- [ ] Portfolio totals are deterministic when a fixed current date is provided.
- [ ] Filtering does not mutate the precomputed property array.

## 3. Interaction gate

### Filters

- [ ] Every filter has a visible label and count.
- [ ] Selected state is exposed with `aria-pressed` or a complete WAI-ARIA tabs implementation.
- [ ] Filter activation works with mouse, Enter, and Space.
- [ ] Result count updates in a polite live region.
- [ ] A zero-result fixture displays the empty state and Reset filters action.
- [ ] Reset returns to all properties.

### Property drawer

- [ ] Every property opens the correct detail view.
- [ ] The complete property name and metadata are readable.
- [ ] All expected checklist steps appear in order.
- [ ] Focus moves into the drawer when it opens.
- [ ] Tab and Shift+Tab stay within the modal interaction.
- [ ] Escape closes the drawer.
- [ ] The close icon has an accessible name and visible tooltip.
- [ ] Overlay activation closes the drawer without closing from clicks inside it.
- [ ] Focus returns to the exact invoking property button.
- [ ] Background content is inert while the drawer is open.
- [ ] Body scrolling is restored after every close path.

### Loading and errors

- [ ] The skeleton appears during the simulated delay.
- [ ] Skeleton geometry resembles the final layout and does not shift controls.
- [ ] Loading state is announced without repetitive screen-reader noise.
- [ ] A malformed-data fixture reaches a clear error state.
- [ ] Retry is meaningful or its limitation is documented for static data.

## 4. Accessibility gate

- [ ] One page-level `h1`; heading levels remain logical in cards and drawer.
- [ ] Every interactive element is reachable and operable by keyboard.
- [ ] Focus indicators are visible against every background.
- [ ] Text contrast meets WCAG AA; large display text is not used to excuse weak body contrast.
- [ ] Status always includes text, not colour alone.
- [ ] Progress bars expose names, values, minimums, and maximums.
- [ ] Property images have useful alt text; decorative icons are hidden from assistive technology.
- [ ] Reduced-motion users do not receive unnecessary transitions or shimmer.
- [ ] Touch targets remain comfortable at mobile widths.
- [ ] Automated axe checks report no WCAG A/AA violations on the dashboard and open drawer.
- [ ] Automated results are followed by a manual keyboard pass.

## 5. Responsive gate

Test at these viewport sizes:

| Width | Expected layout |
| --- | --- |
| 360 px | Single-column cards; horizontally scrollable filter row; full-width drawer; no page overflow |
| 390 px | Same as 360 px with comfortable card and drawer padding |
| 768 px | Two-column card layout or a deliberate single-column transition; summary remains readable |
| 1024 px | Two or three columns without cramped card metadata |
| 1440 px | Three-column grid within a constrained content width; no excessive whitespace |

At every width:

- [ ] Long property names do not overlap status or metadata.
- [ ] Dates, action labels, and buttons stay inside cards.
- [ ] Filters remain discoverable and keyboard reachable.
- [ ] The summary metrics do not become nested card clutter.
- [ ] Drawer content has no horizontal overflow.
- [ ] Opening and closing the drawer does not cause a permanent layout jump.

## 6. Performance gate

Run Lighthouse against `npm run build` followed by `npm start`, not the development server.

Targets:

- [ ] Accessibility score: 95 or higher.
- [ ] Best Practices score: 95 or higher.
- [ ] Performance score: no avoidable regression from fonts, icons, or images.
- [ ] Largest Contentful Paint: 2.5 seconds or less as a product guardrail.
- [ ] Interaction to Next Paint: 200 milliseconds or less as a product guardrail.
- [ ] Cumulative Layout Shift: 0.1 or less as a product guardrail.
- [ ] No browser console errors.
- [ ] Responsive images include an accurate `sizes` attribute.
- [ ] Only the interactive dashboard boundary ships client-side state code.

The artificial 450 ms delay is a demonstration requirement and should be explained separately from application processing performance.

## 7. Visual review gate

- [ ] Palette is compatible with Madestays' warm off-white and dark ink brand direction.
- [ ] Display typography feels editorial and intentional, with a reliable fallback.
- [ ] Body typography remains highly legible at dashboard density.
- [ ] Spacing follows a small, repeatable scale.
- [ ] Borders and shadows support hierarchy without making every section float.
- [ ] Supplied property images are treated as real content and not replaced.
- [ ] Missing photography looks intentional rather than broken.
- [ ] Hover, active, focus, disabled, loading, and error states are coherent.
- [ ] The first viewport shows both portfolio context and a clear path into properties.

## 8. Documentation and AI gate

- [ ] README explains setup, assumptions, architecture, validation, AI use, and honest next steps.
- [ ] README names the relevant Codex skills or workflows used.
- [ ] `ai-sessions/` contains the actual reviewed transcript files or valid shared-session links.
- [ ] AI artifacts contain no unrelated conversations, credentials, email history, or personal data.
- [ ] Documentation never claims a transcript, test, deployment, or audit that is absent.
- [ ] The architecture tradeoffs are understandable to a junior developer preparing for a live change.

## 9. Final submission gate

- [ ] Final commit has a clear message and the branch is pushed.
- [ ] Repository link is tested while signed out.
- [ ] Email recipient: `terence@madestays.com`.
- [ ] CC: `james@madestays.com`.
- [ ] Subject: `Junior Software Engineer – Take Home Task`.
- [ ] Email body includes the repository link and a concise thank-you.
- [ ] No additional attachments are included unless requested.
- [ ] The candidate can complete the walkthrough in under ten minutes.

## Stop rule

Once all required gates pass, stop. A tested, coherent submission is stronger than another feature added after the repository is already ready.
