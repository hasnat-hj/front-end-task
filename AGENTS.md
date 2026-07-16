# Madestays Owner Onboarding Dashboard

## Project objective

Build a polished, responsive owner-facing onboarding dashboard using Next.js, React, TypeScript and CSS Modules.

Do not add authentication, backend APIs, databases or unrelated features.

## Technology

- Next.js App Router
- React
- TypeScript
- CSS Modules
- Plain global CSS variables
- No Tailwind
- No Material UI
- No Bootstrap
- No global state library

## Product requirements

- Show every property in the portfolio.
- Show portfolio-level onboarding progress.
- Allow filtering by derived property status.
- Show full onboarding details for a selected property.
- Simulate loading and display skeletons.
- Display a proper empty-filter state.
- Handle missing, unordered and unknown data safely.
- Support desktop, tablet and mobile.

## Data rules

- `onboardingStepDefinitions` defines the expected checklist.
- It also controls the display order.
- Missing steps should be treated as `not_started`.
- A property is live only when all expected steps are complete.
- A property needs attention when any step is `action_required`.
- Unknown status strings must display using a neutral fallback.
- Never invent missing notes or information.
- Blank image URLs must use an intentional fallback.

## Styling rules

- Use CSS Modules for component styles.
- Use `globals.css` for design variables, reset styles and typography.
- Do not use inline styles except where truly dynamic values require them.
- Use ordinary CSS media queries.
- Status must not be communicated using colour alone.
- Keep the appearance premium, restrained and readable.

## TypeScript rules

- Do not use `any`.
- Keep interfaces and functions simple.
- Avoid complicated generics.
- Keep calculations outside React components.

## Definition of done

Before declaring work complete:

1. Run `npm run lint`.
2. Run `npx tsc --noEmit`.
3. Run `npm run build`.
4. Test filters, missing image, empty checklist, unknown status, missing notes and mobile layout.
