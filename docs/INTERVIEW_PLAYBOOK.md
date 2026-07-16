# Interview Playbook

The interview is part of the task. The goal is not to memorize every line; it is to explain the product decisions, trace the data flow, and make a small change calmly.

## Seven-minute walkthrough

### 1. Start with the owner problem - 45 seconds

"An owner needs to know three things quickly: how close the portfolio is to market, which homes need their action, and exactly what is blocking each home. I designed the first view around those questions."

Show:

- Portfolio readiness.
- Needs-attention and passed-target counts.
- Status filters.
- Action count on a card.

### 2. Explain the awkward data - 60 seconds

Open the strongest examples:

- Kingsgate: empty supplied checklist becomes ten not-started steps.
- The Old Rectory: long name and unknown `on_hold` status.
- Porthcurno: missing image fallback.
- Eaton Square: action required without an invented note.

Explain that `onboardingStepDefinitions` is the source of truth, not each property's raw step array.

### 3. Trace the architecture - 90 seconds

Use this route through the code:

1. `src/lib/onboarding-schema.ts` validates the external JSON boundary.
2. `src/lib/onboarding-repository.ts` owns loading and keeps raw data on the server.
3. `src/lib/onboarding.ts` normalises checklists and creates a dashboard view model.
4. `src/app/page.tsx` streams the loading fallback and passes serializable data.
5. `src/components/Dashboard.tsx` owns only filter and selected-property state.

One-sentence explanation:

"The server turns uncertain input into a stable presentation model once, so the client components stay focused on interaction rather than business rules."

### 4. Explain the visual system - 60 seconds

Cover:

- Brand-compatible warm neutral and ink palette.
- Editorial display type plus a clean operational body face.
- Colour-backed but text-labelled statuses.
- Constrained width, consistent spacing, and responsive card tracks.
- Real image treatment with a resilient fallback.

Do not describe it as "luxury because it has gold." Talk about restraint, readability, and trust.

### 5. Show interaction quality - 60 seconds

Demonstrate:

- Filter with keyboard.
- Open the drawer.
- Tab within it.
- Close with Escape.
- Confirm focus returns to the card action.
- Show the mobile layout.

### 6. Close with tradeoffs - 45 seconds

Good tradeoffs to name:

- Zod adds one dependency but confines runtime uncertainty to one boundary.
- The artificial delay exists only to demonstrate a streamed loading state.
- The dashboard derives overdue information without changing checklist status rules.
- No editing, authentication, charts, or backend were added because the brief rewards focused polish.

## Code study map

Know these files in this order:

1. `src/types/onboarding.ts`
2. `src/lib/onboarding.ts`
3. `src/lib/dates.ts`
4. `src/lib/onboarding-schema.ts`
5. `src/components/Dashboard.tsx`
6. `src/components/PropertyCard.tsx`
7. `src/components/PropertyDrawer.tsx`
8. `src/app/page.tsx`
9. The matching CSS Modules and `src/app/globals.css`

For every file, be able to answer:

- What responsibility does this file own?
- What data enters and leaves it?
- Which edge case does it protect?
- What would break if it were removed?

## Concepts to explain in plain language

### TypeScript

- **Interface:** the required shape of an object.
- **Union type:** a value limited to a known set, such as property statuses.
- **Optional property:** a field that may be absent, such as `note?: string`.
- **`Omit`:** reuse an existing object shape while replacing selected fields.
- **`Record`:** an object whose keys and values follow declared types.
- **`unknown`:** data is not trusted until it is checked.

### JavaScript data methods

- **`Map`:** fast lookup of supplied steps by ID.
- **`map`:** transform every definition into one normalized step.
- **`filter`:** keep values matching a condition.
- **`some`:** ask whether at least one step matches.
- **`every`:** ask whether all expected steps match.
- **`reduce`:** combine property progress into portfolio totals.
- **`sort`:** create a deliberate priority order without relying on input order.

### React

- **Props:** serializable dashboard data flows down into components.
- **`useState`:** stores the selected filter and property ID.
- **`useMemo`:** avoids repeating filtered lookup work when unrelated state is unchanged.
- **`useCallback`:** gives the drawer a stable close function.
- **`useEffect`:** manages browser-only modal behaviour and cleanup.
- **Conditional rendering:** displays the drawer, fallback, error, or empty state only when relevant.

### Next.js

- **Server Component:** reads and prepares data without adding that work to the browser bundle.
- **Client Component:** owns state, event handlers, effects, and browser APIs.
- **Suspense:** streams a meaningful fallback while asynchronous server work completes.
- **`next/image`:** creates responsive image sources and reserves visual space.
- **Error boundary:** provides a controlled route-level failure state.

## Likely questions

### Why not calculate status inside each card?

Because the same rules are needed by cards, filters, totals, sorting, and the drawer. Computing a view model once prevents duplication and inconsistent results.

### Why is an empty checklist 0 of 10 instead of 0 of 0?

The definition list is the expected contract. A missing property step means work has not started; it does not mean the requirement disappeared.

### Why allow a string for step status?

The data already contains an unknown `on_hold` value. Treating raw step status as open input lets the UI preserve unexpected values safely, while the derived property status remains a strict union.

### Why use Zod for a local file?

The exercise emphasizes realistic, awkward data. Zod makes the trust boundary explicit, produces a controlled error instead of component failures, and keeps validation out of the UI. It is the one non-visual dependency whose tradeoff should be explained clearly.

### Why sort needs-attention properties first?

The owner should see blocked work before completed work. Within a status, target date provides a predictable tie-breaker. This is documented as a product assumption rather than hidden behaviour.

### Why a drawer instead of a route?

The owner is comparing several properties. A drawer preserves portfolio context, supports quick review, and fits the small dataset. A route would be preferable if detail workflows became editable or substantially deeper.

### What would change with a real API?

The repository would fetch real data and the artificial delay would disappear. The schema, domain normalisation, view model, and UI contracts could remain unchanged.

### What would you do with more time?

Name only high-value work: real property-image infrastructure, URL-persisted filtering if users share portfolio views, and deeper integration tests when editing workflows exist. Do not pitch unrelated product features.

## Live-change practice

Complete each without AI and explain the change while making it.

### Five-minute changes

- Rename "Needs attention" to "Action needed" in one source of truth.
- Change the desktop grid from three columns to two.
- Change the simulated delay from 450 ms to 300 ms.
- Add a new neutral raw status such as `awaiting_review` and show its label.
- Move Live before Not started in filter order.
- Change the summary from completed-step copy to remaining-step copy.
- Adjust one design token and identify every component it affects.

### Ten-minute changes

- Add a "Missing photography" filter without changing raw data.
- Add target-date sorting as a user-selectable option.
- Add a portfolio metric for total owner actions.
- Show the first action-required checklist label on needs-attention cards.
- Add a test for a duplicated property ID.
- Replace the drawer's custom semantics with a native dialog while preserving focus restoration.

### Practice sequence

For each change:

1. State which layer owns the behaviour.
2. Find the smallest source-of-truth edit.
3. Make the change.
4. Run the narrowest relevant test.
5. Run TypeScript or lint if the contract changed.
6. Check the browser.
7. Explain one tradeoff.

## Interview discipline

- Do not claim production readiness where the task uses simulated data.
- Do not describe AI-generated decisions as personal decisions unless you reviewed and understood them.
- If you do not know, say what you would inspect next.
- Prefer a small correct change over a broad refactor during the call.
- Keep the terminal, editor, app, and relevant test file ready before the interview.
- End by returning the app and tests to a passing state.
