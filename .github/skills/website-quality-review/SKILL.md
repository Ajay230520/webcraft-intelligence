---
name: website-quality-review
description: Audit a website or web application before handoff, launch, or after a redesign. Review usability, responsive behavior, accessibility, performance, SEO, security basics, content accuracy, and functional states; then prioritize fixes.
---

# Website quality review

## Review method

1. Identify the important user journeys and supported browsers/devices.
2. Run available automated checks, but do not treat a score as proof of quality.
3. Inspect pages at narrow and wide viewports.
4. Test keyboard navigation, focus visibility, form labels, validation, and reduced motion.
5. Inspect loading, empty, error, success, and disabled states.
6. Check metadata, headings, links, image alternatives, and content accuracy.
7. Review image/font/script weight and perceived performance.
8. Review security basics: secret exposure, unsafe rendering, input validation, authorization boundaries, and dependency advisories where tools permit.
9. Record findings with evidence and reproducible steps.
10. Fix critical issues and rerun relevant checks.

## Severity

- **Blocker:** prevents a critical task, exposes sensitive data, or creates a severe accessibility/security failure.
- **High:** major journey is broken or important users are excluded.
- **Medium:** noticeable usability, responsive, content, or performance defect with a workaround.
- **Low:** polish or minor inconsistency.

## Finding format

For each issue include:
- severity and category;
- affected route/component and viewport;
- observed behavior;
- expected behavior;
- reproduction steps/evidence;
- user impact;
- recommended fix;
- verification result.

## Do not overclaim

- Distinguish automated findings from manual inspection.
- State which browsers, devices, and assistive technologies were actually tested.
- Do not claim WCAG conformance based only on a scanner.
- Do not claim security certification or production readiness without an appropriately scoped review.
- List untested areas and residual risks.

## Final report

Summarize release recommendation, prioritized findings, fixes applied, checks run, and remaining risks. Use `checklists/website-launch.md` as the baseline.
