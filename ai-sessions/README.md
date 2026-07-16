## Implementation Summary

The dashboard was developed in stages, beginning with requirements analysis, data modelling and status derivation, followed by the main portfolio interface, property detail drawer, loading states and edge-case refinement.

### Core functionality

* Portfolio-level onboarding summary
* Property status filtering
* Responsive property cards
* Complete property onboarding checklist
* Derived progress, status and owner-action counts
* Property detail drawer with keyboard and focus handling
* Responsive desktop, tablet and mobile layouts

### Loading and empty states

A simulated one-second data-loading delay was added to demonstrate realistic loading behaviour using reusable skeleton components.

Filter interactions were refined so that:

* filters display a loading state only when required;
* previously loaded filters respond immediately;
* filters with zero results skip unnecessary loading;
* empty results display a clear message and a reset-filter action.

The original dataset contains at least one property in every available status category, so a second demonstration profile was created specifically to show the empty-filter experience:

* `/` — original Charlotte Pemberton dataset
* `/profile2` — demonstration Eleanor Hartwell dataset with no live properties

The second profile is used only to demonstrate empty-state behaviour without modifying the supplied source data.

### Edge-case handling

The implementation handles:

* missing and unordered onboarding steps;
* empty property checklists;
* unknown statuses such as `on_hold`;
* missing action-required notes;
* long property names;
* incomplete properties with past target dates;
* blank image values;
* remote image URLs returning `404` responses;
* filters with no matching properties.

Blank or failed property images display a designed fallback instead of a broken-image icon.

### Validation

The following checks were completed successfully:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Manual browser testing covered:

* both profile routes;
* all filters;
* loading skeletons;
* empty states and filter reset;
* property drawer interactions;
* image fallbacks;
* responsive layouts;
* browser console errors.

## Deployment

The application is deployed on Vercel:

* [Original profile](https://madestays-frontend-demo-azure.vercel.app/)
* [Empty-state demonstration profile](https://madestays-frontend-demo-azure.vercel.app/profile2)

Development was completed using separate Git branches:

* `pre-main` for implementation and review
* `main` for production deployment

Changes were merged through a pull request. Merging into `main` triggered the Vercel CI/CD deployment workflow.
