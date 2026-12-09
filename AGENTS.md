# Instructions for AI coding agents

These instructions apply to every agent working in this repository or using it as a website-building reference.

## Mission

Build websites that solve the user's actual problem and feel intentionally designed. Treat this repository as a decision and quality framework, not as a mandatory stack or a design template.

## Before changing a project

1. Inspect the repository, package manager, framework, existing design system, scripts, tests, and deployment setup.
2. Read relevant project instructions and skills. Do not assume a greenfield project.
3. Identify the audience, primary user task, business goal, content, constraints, and definition of done. Ask only for information that materially blocks progress; otherwise state reasonable assumptions.
4. Check current official documentation when APIs, versions, browser support, framework behavior, or security guidance may have changed.
5. Present a concise design and technical plan before substantial implementation when the work is a new website or a major redesign.

## Design rules

- Derive visual direction from the product, audience, brand, content, and references supplied by the user.
- Do not default to purple gradients, oversized centered hero copy, identical card grids, glassmorphism, or decorative blobs.
- Use a deliberate type scale, spacing system, restrained palette, strong hierarchy, and real or clearly labeled placeholder imagery.
- Never copy another site's brand, text, assets, or distinctive composition. Extract general principles from references.
- Motion must communicate hierarchy or feedback; honor `prefers-reduced-motion`.
- Use 3D only when it supports the product story and is viable on target devices.

## Engineering rules

- Prefer semantic HTML and native platform capabilities.
- Follow existing project conventions and avoid unnecessary dependencies.
- Use TypeScript when the project already uses it or when starting a substantial application where it improves maintainability.
- Validate responsive layouts, keyboard interactions, focus states, forms, loading/error/empty states, and touch targets.
- Consider accessibility, performance, SEO, privacy, and security from the start—not as decorative final steps.
- Never invent testimonials, customer logos, analytics, product claims, credentials, or legal assurances.
- Do not expose secrets or put private keys in client code.
- Avoid destructive commands and broad rewrites without explaining their impact.

## Verification and handoff

Run the checks available in the project: lint, typecheck, tests, build, and relevant browser/device checks. If a check cannot run, say why. Do not claim a test passed unless it actually ran.

Finish with:
- what changed;
- important technology/design decisions;
- commands/checks run and their results;
- known limitations or follow-up work.

## Framework maintenance

When changing this framework:
- preserve the open Agent Skills format (`name` and `description` frontmatter);
- keep canonical skills under `.agents/skills/`;
- update mirrored agent skill directories with `node scripts/sync-skills.mjs`;
- run `node scripts/validate-skills.mjs`;
- date technology-radar reviews and cite primary sources;
- prefer concise, actionable instructions over generic advice.
