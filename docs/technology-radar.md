# Technology radar

**Last reviewed:** 2026-12-09  
**Policy:** This is a decision framework, not a claim that every item below is the newest release.

Before recommending a tool, verify its current stable version, release activity, maintenance, license, security posture, compatibility, and official migration guidance.

## Initial radar

| Area | Starting position | Status | Selection rule |
|---|---|---|---|
| HTML | Semantic HTML | Adopt | Default foundation |
| CSS | Modern CSS; use project conventions | Adopt | Prefer platform features before adding a library |
| JavaScript | Modern ECMAScript | Adopt | Use TypeScript where it improves project safety |
| TypeScript | Strict mode for substantial apps | Adopt | Keep types aligned with runtime validation |
| React | Use when interactive component architecture is justified | Adopt | Verify current React and framework guidance |
| Next.js | Consider for React apps needing integrated routing/rendering/server features | Adopt | Do not use automatically for every site |
| Vite | Consider for client-rendered apps and tooling | Adopt | Prefer when server rendering is not needed |
| Astro | Consider for content-first sites | Assess | Evaluate integration and interactivity needs |
| Tailwind CSS | Optional utility-first styling | Trial | Use only if it fits team preference and project conventions |
| GSAP | Advanced timeline/scroll animation | Trial | Check licensing and current plugin terms |
| Three.js | WebGL/3D experiences | Trial | Require a clear product reason and device budget |
| Playwright | Browser-level end-to-end checks | Adopt | Use for critical user journeys where practical |

## Selection checklist

Score candidate tools against:
1. User and product fit.
2. Official maintenance and release activity.
3. Documentation quality.
4. Browser/runtime support.
5. Accessibility implications.
6. Security advisories and supply-chain risk.
7. License and commercial restrictions.
8. Bundle/runtime cost.
9. Integration and migration cost.
10. Team familiarity and long-term ownership.

## Review process

For each change, record:
- date reviewed;
- official source links;
- versions or compatibility range checked;
- why status changed;
- migration or adoption notes.

Do not label a tool deprecated, unsafe, or outdated without reliable evidence. If evidence is missing, mark it **Needs verification**.
