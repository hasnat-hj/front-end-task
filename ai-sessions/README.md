# AI Sessions

This directory contains the relevant Codex session transcripts from the development of the Madestays Owner Onboarding Dashboard.

## How Codex Was Used

Codex was used as a development assistant for planning, implementation support, code review and validation. The final product decisions, architecture choices and acceptance of generated changes remained my responsibility.

## Development Process

### 1. Requirements and Data Analysis

Before implementation, I reviewed the supplied brief and onboarding dataset to identify:

* The main owner journey and information hierarchy
* Required functionality and states
* Appropriate property-level status rules
* Progress calculation rules
* Missing, unordered and unexpected data
* Features that were outside the scope of the exercise

The initial approach prioritised a small, polished and understandable application rather than adding unnecessary features.

### 2. Technical Planning

The application was planned around the following stack:

* Next.js App Router
* React
* TypeScript
* CSS Modules
* Local React state
* No backend or database
* No global state-management library
* No large UI or styling framework

The implementation was divided into small milestones so that each stage could be reviewed and validated independently.

### 3. Data Modelling and Business Logic

The first implementation milestone focused on the data layer.

This included:

* Defining TypeScript interfaces for the supplied data
* Using the onboarding step definitions as the source of truth
* Normalising property checklist data
* Sorting onboarding steps into their intended order
* Treating missing checklist entries as not started
* Calculating completion counts and progress percentages
* Deriving the overall status of each property
* Calculating portfolio-level totals

Business rules were kept outside the presentation components to make them easier to test, explain and modify.

### 4. Dashboard Overview

The second milestone implemented the main dashboard experience:

* Personalised owner header
* Portfolio-level progress summary
* Status filter controls
* Responsive property card layout
* Property progress indicators
* Action-required counts
* Target go-live dates
* Missing-image fallback

The visual design used CSS Modules and shared CSS variables to maintain consistent spacing, typography, colour and responsive behaviour.

### 5. Property Detail Experience

The next milestone added the property detail drawer, including:

* Full property information
* All expected onboarding steps
* Step-level statuses
* Notes where supplied
* Overall property progress
* Close-button interaction
* Escape-key support
* Responsive full-screen behaviour on smaller displays

### 6. Loading, Empty and Awkward Data States

The application was then reviewed against the edge cases contained in the supplied dataset.

This included handling:

* Simulated loading with skeleton content
* Filters with no matching properties
* Properties with no supplied checklist entries
* Onboarding steps supplied in an unexpected order
* Unknown statuses such as `on_hold`
* Missing property images
* Missing action-required notes
* Very long property names
* Incomplete properties with target dates in the past

Unexpected data is displayed using safe fallbacks rather than being discarded or causing the interface to fail.

### 7. Review and Refinement

After the core implementation was complete, Codex was used to review the changes for:

* Requirement gaps
* Incorrect status or progress calculations
* Accessibility concerns
* Responsive layout issues
* Unnecessary abstractions
* TypeScript complexity
* Code that would be difficult to explain or modify during an interview

The implementation was refined based on concrete findings rather than automatically accepting every suggestion.

### 8. Validation

The final application was checked using:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Manual checks were also performed across the main interactions and edge cases, including:

* Every property filter
* Property drawer opening and closing
* Keyboard interaction
* Loading and empty states
* Missing images
* Empty checklists
* Unknown status values
* Long content
* Desktop and mobile layouts

## Human Review and Ownership

Although Codex assisted with parts of the planning, coding and review process, I reviewed the generated changes and remained responsible for:

* Product and design decisions
* Technology choices
* Property-status rules
* Progress calculations
* Component structure
* Acceptance or rejection of suggested changes
* Manual testing
* Final submission quality

The final implementation was kept deliberately straightforward so that I could explain and modify it during the follow-up technical discussion.

## Included Sessions

The relevant Codex transcripts are stored in this directory as JSONL files.

Unrelated sessions, credentials and personal information were excluded or redacted before submission.
