# Codex Session Log

This document summarises the Codex-assisted planning, implementation, review and validation process used to build the Madestays Owner Onboarding Dashboard. It is a human-readable record of the development approach; the relevant raw Codex session files are included separately where available.

## 1. Project Context

The project was completed as a front-end take-home exercise for Madestays.

The objective was to build a polished owner-facing dashboard that allows a property owner to:

* review all properties in their portfolio;
* understand overall onboarding progress;
* identify properties that require attention;
* inspect the complete onboarding checklist for an individual property.

The supplied brief emphasised producing something small and well considered rather than adding unnecessary functionality. The implementation was therefore focused on product clarity, robust data handling, responsive design and maintainable React code.

The selected technology stack was:

* Next.js App Router
* React
* TypeScript
* CSS Modules
* Local JSON data
* Zod for runtime validation

Authentication, backend APIs, databases, Tailwind, Material UI, Bootstrap and global state-management libraries were intentionally kept outside the scope of the project.

---

## 2. Requirements Analysis

Before implementation began, the brief and supplied dataset were reviewed to identify the functional requirements, technical constraints and expected user journey.

### Core requirements identified

The application needed to:

* display every property in the owner’s portfolio;
* provide a portfolio-level overview of onboarding progress;
* make each property’s current status visible without requiring a click;
* allow properties to be filtered by onboarding status;
* provide a detailed view containing the complete onboarding checklist;
* simulate a short data-loading delay;
* display meaningful loading skeletons;
* display a proper empty state when no properties match a filter;
* handle incomplete, unordered and unexpected data safely;
* support desktop, tablet and mobile layouts.

### Product priorities

The main product question was identified as:

> What information does a property owner need to understand immediately when opening the dashboard?

The resulting information hierarchy prioritised:

1. Portfolio readiness
2. Properties requiring owner attention
3. Individual property progress
4. Target go-live dates
5. Full onboarding checklist details

Features that did not directly support this user journey were deliberately avoided.

---

## 3. Data Review and Business Rules

The JSON dataset was reviewed before the UI was designed because several important interface decisions depended on how incomplete or unexpected data should be interpreted.

The following rules were established.

### Checklist source of truth

`onboardingStepDefinitions` was treated as the source of truth for:

* the expected number of onboarding steps;
* each step’s label;
* the correct display order.

Property-level `steps` arrays were not assumed to be complete or correctly ordered.

### Missing steps

When a property does not contain a supplied entry for an expected onboarding step, that step is treated as:

```text
not_started
```

This ensures that a property with an empty `steps` array still displays a complete ten-step checklist with zero progress.

### Property-level status

The dataset contains step-level statuses but does not provide one overall status for each property. A property status was therefore derived using the following priority:

1. `live` when every expected onboarding step is complete;
2. `needs_attention` when at least one step requires owner action;
3. `in_progress` when onboarding has started but is not complete;
4. `not_started` when no onboarding work has begun.

These rules were centralised so that summary totals, filters and property cards use the same logic.

### Progress calculation

Progress is calculated using:

```text
completed expected steps / total onboarding step definitions
```

The calculation does not use the length of a property’s supplied `steps` array because that data may be incomplete.

### Unknown statuses

The dataset contains an `on_hold` value that is not included in the supplied status legend.

Unknown statuses are therefore:

* preserved rather than discarded;
* converted into a human-readable label such as `On hold`;
* displayed using a neutral visual style.

This prevents an unexpected backend value from breaking the dashboard.

### Missing content

The following rules were also established:

* missing notes are not invented;
* blank image values display an intentional fallback;
* long property names must wrap or truncate gracefully;
* completed properties are not marked overdue even when their historical target date has passed;
* incomplete properties with past target dates may be highlighted as past target.

---

## 4. Technical and Design Decisions

The implementation approach was decided before starting the main build.

### CSS Modules instead of a UI framework

CSS Modules were selected because they provide:

* locally scoped component styles;
* direct control over the visual design;
* no large styling dependency;
* straightforward responsive CSS;
* code that can be explained and modified during the follow-up interview.

Shared colours, spacing, typography and visual values were placed in global CSS custom properties.

### Server and client responsibilities

The local JSON dataset is loaded through a server-side repository layer.

Server-side responsibilities include:

* reading the supplied data;
* validating its shape;
* transforming it into a dashboard-ready view model.

Client-side components remain focused on interaction such as:

* changing filters;
* selecting a property;
* opening and closing the details drawer.

### Runtime validation

Zod was added to validate the local dataset at runtime.

This provides a clear failure point if:

* required property fields are missing;
* values have unexpected types;
* the supplied data structure changes.

### Local React state

A global state library was not introduced because the application only requires a small amount of interactive state:

* the selected filter;
* the selected property;
* drawer visibility.

Local React state keeps the implementation smaller and easier to maintain.

### Detail drawer

A right-side property drawer was selected instead of a separate route because it allows the owner to inspect multiple properties while keeping the portfolio context visible.

The drawer becomes full width on smaller screens.

### Scope control

The following features were considered unnecessary for the exercise and intentionally excluded:

* authentication;
* editable onboarding forms;
* document uploads;
* notifications;
* maps;
* charts;
* dark mode;
* a database;
* a global store;
* fake action buttons that do not lead to a real workflow.

---

## 5. Implementation Milestones

The project was implemented in stages so that each milestone could be reviewed before continuing.

### Milestone 1: Project foundation

The project was initialised as a Next.js App Router application with:

* React;
* TypeScript;
* ESLint;
* CSS Modules;
* a structured `src` directory.

The supplied JSON dataset was added to the repository and the initial project structure was established.

### Milestone 2: Data modelling and validation

TypeScript interfaces and Zod schemas were created for:

* owner information;
* properties;
* onboarding step definitions;
* property step values;
* status legend values;
* dashboard view models.

A server-side repository was added to load and validate the dataset.

This separated raw data access from the presentation components.

### Milestone 3: Data normalisation and derived values

Calculation-heavy logic was moved into library functions.

This included:

* ordering property steps using the definitions;
* generating missing expected steps;
* calculating completed-step counts;
* calculating progress percentages;
* counting action-required steps;
* deriving property-level status;
* calculating portfolio-level totals;
* identifying past-target properties;
* sorting properties by attention priority.

Keeping this logic outside React components made the business rules easier to review and modify.

### Milestone 4: Portfolio dashboard

The main dashboard interface was then implemented with:

* a personalised owner header;
* portfolio readiness summary;
* overall progress indicator;
* total property count;
* live-property count;
* needs-attention count;
* status filter controls;
* responsive property grid;
* property cards;
* status badges;
* progress bars;
* bedroom and location metadata;
* action-required counts;
* target go-live dates.

The property cards were designed to provide the most important information without requiring the owner to open each property.

### Milestone 5: Filtering

Filtering was added using the derived property statuses.

The available categories include:

* all properties;
* needs attention;
* in progress;
* live;
* not started.

Each filter displays its matching property count.

When a filter has no results, the dashboard displays a proper empty state with an option to return to all properties.

### Milestone 6: Property detail drawer

A property details drawer was built containing:

* full property name;
* location;
* bedroom count;
* target go-live date;
* property image or fallback;
* overall status;
* completion percentage;
* complete onboarding checklist;
* correctly ordered steps;
* step-level status badges;
* notes only where supplied.

Interaction support includes:

* close button;
* Escape-key closing;
* focus restoration after closing;
* body scroll locking while the drawer is open;
* full-width mobile behaviour.

### Milestone 7: Loading and error states

A simulated loading experience was added using Suspense and loading skeletons.

An error boundary with a retry action was also included so that failures do not result in a blank page.

### Milestone 8: Responsive and visual refinement

CSS Modules and shared CSS variables were used to create a restrained premium visual system.

Responsive work covered:

* three-column desktop property layouts;
* reduced tablet columns;
* single-column mobile cards;
* full-width mobile drawer;
* long property names;
* wrapped metadata;
* checklist badges and notes;
* reduced drawer image height;
* consistent spacing and typography.

---

## 6. Edge Cases Reviewed

The implementation was reviewed against the awkward cases contained in the supplied dataset.

### Empty checklist

A property with no supplied steps still displays:

* all expected onboarding steps;
* every step as not started;
* zero completed steps;
* zero percent progress.

### Unordered steps

Property steps are displayed according to `onboardingStepDefinitions.order`, not the order in which they appear in the property data.

### Unknown status

Unknown values such as `on_hold` are converted into a readable label and displayed using a neutral fallback style.

### Blank image

A blank image value displays a designed photography-pending placeholder instead of an empty space or broken icon.

### Broken remote image

Broken remote image handling was reviewed separately because remote placeholder URLs can fail even when the original value is not blank. A client-side fallback was identified as the correct final behaviour.

### Missing action note

When a step requires action but has no supplied note, the application displays the status without creating a fictional explanation.

### Long property name

The longest supplied property name was tested in:

* property cards;
* drawer headings;
* mobile layouts.

The card version is constrained while the drawer allows the complete title to wrap.

### Past target date

Incomplete properties with past target dates can be marked as past target.

A live property with an older target date is not treated as overdue because its onboarding is complete.

### Empty filter

Filters with no matching properties display an intentional empty state and reset action instead of a blank grid.

### Responsive behaviour

The dashboard and drawer were reviewed at desktop, tablet and mobile sizes.

---

## 7. Accessibility Review

Accessibility was considered during the implementation rather than added only at the end.

The review covered:

* semantic buttons for filters;
* visible keyboard focus styles;
* descriptive status text rather than colour-only status;
* Escape-key drawer closing;
* focus restoration after closing;
* body scroll management;
* readable contrast;
* responsive text wrapping;
* accessible close-button labels.

One issue identified during review was that filter controls had initially used ARIA tab semantics while behaving as ordinary filter buttons.

The preferred correction was to use standard button semantics unless the full keyboard interaction model for tabs is implemented.

---

## 8. Validation and Quality Checks

The following automated checks were run:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm audit --omit=dev
```

Results at the time of review:

* ESLint passed;
* TypeScript validation passed;
* production build passed;
* the security audit reported zero vulnerabilities;
* the application loaded successfully at `http://127.0.0.1:3000`.

Manual validation covered:

* all property filters;
* property-card interactions;
* drawer opening and closing;
* Escape-key closing;
* focus restoration;
* loading skeletons;
* empty results;
* missing image fallback;
* empty checklist handling;
* unordered checklist data;
* unknown statuses;
* missing notes;
* long property names;
* past target dates;
* desktop layout;
* tablet layout;
* mobile layout.

---

## 9. Code Review and Refinement

After the core implementation was complete, Codex was used for an additional review pass rather than immediately adding more features.

The review focused on:

* requirement gaps;
* incorrect business rules;
* status and progress calculation errors;
* accessibility issues;
* responsive layout problems;
* unnecessary dependencies;
* TypeScript complexity;
* code that would be difficult to explain during an interview;
* incomplete validation;
* remaining edge cases.

Changes were considered individually rather than accepting every suggestion automatically.

The main conclusion was that further feature expansion would provide less value than focused testing, accessibility fixes and final polish.

---

## 10. Current Strengths

The current implementation:

* satisfies the core brief;
* maintains a deliberately limited scope;
* handles the supplied awkward data cases;
* separates business rules from presentation components;
* uses runtime validation;
* provides responsive layouts;
* includes loading, error and empty states;
* provides accessible drawer interactions;
* avoids unnecessary frameworks and state libraries;
* remains straightforward enough to explain and modify during the interview.

---

## 11. Final Submission Checks

The final pre-submission work was focused on quality rather than additional features.

The remaining checks included:

1. Add focused automated tests for:

   * data normalisation;
   * property-status derivation;
   * progress calculations;
   * date handling;
   * schema validation;
   * filtering.

2. Confirm the filter controls use appropriate button semantics.

3. Confirm broken remote image URLs fall back cleanly.

4. Check dependency hygiene using:

```bash
npm ls --depth=0
```

5. Ensure the Git working tree is clean and intentional.

6. Confirm the correct dataset location is used by the application.

7. Include the relevant Codex transcript files.

8. Keep this document clearly labelled as a human-readable session summary rather than a raw transcript.

9. Perform a clean-clone style installation and build check.

10. Re-run:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm audit --omit=dev
```

---

## 12. AI Usage and Ownership

Codex was used as a development assistant for:

* requirements analysis;
* implementation planning;
* data modelling;
* coding support;
* edge-case identification;
* code review;
* validation guidance.

Final responsibility remained with me for:

* product decisions;
* technology selection;
* status and progress rules;
* design direction;
* component structure;
* reviewing generated code;
* accepting or rejecting suggested changes;
* manual testing;
* final submission quality.

The application was intentionally kept understandable and maintainable so that I could explain the implementation and make changes during the follow-up technical interview.
