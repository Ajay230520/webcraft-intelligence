# Website launch checklist

## Product and content
- [ ] Primary user task is obvious.
- [ ] Navigation and page hierarchy match user needs.
- [ ] Content is accurate; no invented proof or placeholder claims remain.
- [ ] Forms explain validation and success/error outcomes.

## Responsive and interaction
- [ ] Narrow mobile, tablet, and desktop layouts checked.
- [ ] No unintended horizontal overflow.
- [ ] Touch targets and spacing are usable.
- [ ] Keyboard navigation and visible focus work.
- [ ] Loading, empty, error, disabled, and success states are covered.

## Accessibility
- [ ] Semantic landmarks and heading hierarchy.
- [ ] Images have appropriate alternative text.
- [ ] Form controls have labels and useful errors.
- [ ] Contrast is sufficient.
- [ ] Reduced-motion preference is respected.

## Engineering and security
- [ ] Lint, typecheck, tests, and production build run where configured.
- [ ] No secrets in source or client bundle.
- [ ] Authorization and validation are enforced server-side where applicable.
- [ ] Dependencies and licenses reviewed.
- [ ] Error handling does not leak sensitive details.

## SEO and performance
- [ ] Page titles, descriptions, canonical URLs, and social metadata checked where relevant.
- [ ] Images sized and compressed appropriately.
- [ ] Fonts and third-party scripts are controlled.
- [ ] Core user journeys feel responsive on mobile.
- [ ] Analytics/cookies respect privacy requirements.

## Handoff
- [ ] Setup and deployment instructions are accurate.
- [ ] Environment variable names documented without secret values.
- [ ] Known limitations and uncompleted checks disclosed.
