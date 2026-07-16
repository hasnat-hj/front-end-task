# Madestays Owner Onboarding Dashboard

## Overview

A responsive dashboard that helps a property owner track onboarding progress across their Madestays portfolio.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Technology

- Next.js
- React
- TypeScript
- CSS Modules
- Zod for runtime data validation
- Lucide for accessible interface icons

## Architecture

- The JSON source is imported only by a server-side repository.
- Runtime schemas validate required fields, URLs and unique property/step identifiers.
- A single view-model builder normalises checklists and precomputes property status, progress, overdue state, filter counts and portfolio totals.
- The client receives presentation-ready data and owns only filter and drawer state.
- Suspense provides the simulated loading state, while the route error boundary provides a retry path for invalid or unavailable data.

## Project documentation

- [Flagship submission plan](./docs/FLAGSHIP_PLAN.md)
- [Quality gates](./docs/QUALITY_GATES.md)
- [Interview playbook](./docs/INTERVIEW_PLAYBOOK.md)

## Assumptions

- A property is live only when all expected onboarding steps are complete.
- Any action-required step places a property in Needs attention.
- Missing steps are treated as Not started.
- Unknown statuses receive a neutral fallback.
- Missing images use a designed placeholder.
- The step definitions control checklist order.
- Properties needing action are shown first, then ordered by target date within each status.

## AI usage

I used OpenAI Codex for planning, implementation support and validation. I reviewed the generated changes, made the product decisions and tested the final application.

The relevant transcript notes are available in the `ai-sessions` directory.

## Validation

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- `npm audit --omit=dev`
- Browser checks at desktop and mobile widths

## With more time

- Add automated unit tests for status, schema and date edge cases.
- Persist filter selection in the URL.
- Replace placeholder image URLs with a managed property photography pipeline.
