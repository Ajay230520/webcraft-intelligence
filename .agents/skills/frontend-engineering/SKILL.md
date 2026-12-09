---
name: frontend-engineering
description: Implement, refactor, and maintain production-quality frontend websites and web applications using the project's existing framework and conventions. Use for React, Next.js, Vite, Astro, TypeScript, HTML, CSS, routing, forms, and component work.
---

# Frontend engineering

## First inspect

- Read repository instructions and existing architecture.
- Identify framework, package manager, runtime versions, scripts, design tokens, component library, routing, data fetching, and test strategy.
- Run or inspect baseline checks before making broad changes.
- Keep changes scoped; do not replace working architecture without a reason.

## Implementation

1. Prefer semantic HTML and native browser features.
2. Use components to clarify reusable behavior, not to fragment every line into abstractions.
3. Keep state as local as possible; lift it only when shared behavior requires it.
4. Keep data flow and side effects explicit.
5. Validate untrusted data at runtime when it crosses a trust boundary; TypeScript types alone do not validate external input.
6. Handle loading, empty, error, success, and disabled states.
7. Make forms keyboard-accessible, labeled, validated, and clear about errors.
8. Use responsive CSS and fluid constraints; avoid hard-coded viewport assumptions.
9. Avoid unnecessary dependencies. Explain meaningful additions and check license/maintenance.
10. Keep secrets and privileged logic on the server.

## React-specific guidance

- Follow the current official React documentation and the framework's recommended conventions.
- Avoid unnecessary effects for derived state.
- Keep component identity stable and avoid accidental remounting.
- Use keys based on stable identity, not array position when items can reorder.
- Avoid premature memoization; measure before optimizing.
- Keep server/client boundaries explicit in frameworks that support them.

## CSS and design-system guidance

- Reuse project tokens for color, typography, spacing, radius, and elevation.
- Prefer logical properties and responsive layout primitives.
- Define visible focus states and interaction states.
- Avoid global selectors that unexpectedly affect unrelated components.
- Check reduced-motion preferences and forced-colors/high-contrast behavior where relevant.

## Performance

- Optimize the critical user journey first.
- Size and compress images; use responsive image delivery when available.
- Avoid shipping large libraries for small effects.
- Lazy-load noncritical routes or media where appropriate.
- Avoid layout shifts and expensive scroll/resize handlers.
- Measure with browser tools/Lighthouse rather than guessing.

## Completion

Run relevant lint, typecheck, tests, and production build. Inspect important routes at mobile and desktop widths. Report exactly what ran and any checks that could not be completed.
