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

## Assumptions

- A property is live only when all expected onboarding steps are complete.
- Any action-required step places a property in Needs attention.
- Missing steps are treated as Not started.
- Unknown statuses receive a neutral fallback.
- Missing images use a designed placeholder.
- The step definitions control checklist order.

## AI usage

I used OpenAI Codex for planning, implementation support and validation. I reviewed the generated changes, made the product decisions and tested the final application.

The relevant transcript notes are available in the `ai-sessions` directory.

## Validation

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`

## With more time

- Add automated tests for status and progress calculations.
- Improve focus trapping in the detail drawer.
- Add sorting by target date.
- Persist filter selection in the URL.
