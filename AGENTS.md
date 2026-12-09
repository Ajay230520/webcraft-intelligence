# Instructions for AI coding agents

These instructions apply to every agent working in this repository or using it as a website-building reference.

## Mission

Build websites that solve the user's actual problem and feel intentionally designed. Treat this repository as a decision and quality framework, not as a mandatory stack or a universal design template.

## Before changing a project

1. Inspect the repository, package manager, framework, existing design system, scripts, tests, and deployment setup.
2. Read relevant project instructions and skills. Do not assume a greenfield project.
3. Identify audience, primary user task, business goal, content, constraints, and definition of done.
4. Research current official documentation for version-sensitive decisions.
5. For new websites and major redesigns, define scope, user journeys, architecture, and visual direction before substantial implementation.

## Design and visual communication

- Read the project's DESIGN.md if present; if absent, create a project-specific visual direction from the actual product and audience.
- Do not impose this repository's DESIGN.md on client projects.
- Create a clear hierarchy: orientation → value → evidence → action → reassurance.
- Use diagrams, images, and charts only when they improve understanding or decision-making.
- Use Canva for editable visual layouts and image-generation tools for artwork/illustrations; keep essential text, labels, charts and UI copy editable where practical.
- Never fabricate screenshots, logos, testimonials, metrics, customer outcomes, or product capabilities.
- Use contrast, relevance, whitespace and clear language to guide attention ethically. No fake scarcity, fake urgency, shame, or deceptive friction.
- Provide alt text or a text equivalent for meaningful visuals.

## Engineering rules

- Prefer semantic HTML and native platform capabilities.
- Follow existing project conventions and avoid unnecessary dependencies.
- Use TypeScript when appropriate for project size and maintainability.
- Validate untrusted data at runtime across trust boundaries.
- Validate responsive layouts, keyboard interactions, focus states, forms, loading/error/empty states, and touch targets.
- Consider accessibility, performance, SEO, privacy, and security from the start.
- Never expose secrets or put private keys in client code.
- Avoid destructive commands and broad rewrites without explaining impact.

## Documentation rules

- Keep README as the project's front door with a working quick start.
- Separate agent instructions (AGENTS.md), visual rules (DESIGN.md), and task workflows (SKILL.md).
- Use diagrams for complex systems and sequences; keep source editable.
- Date and cite version-sensitive research.
- Treat star counts as discovery signals, not quality scores.
- Do not claim tests or capabilities that were not verified.

## Verification and handoff

Run relevant lint, typecheck, tests, build, and browser/device checks. If a check cannot run, say why. Finish with changes, decisions, checks/results, limitations, and next steps.

## Framework maintenance

- Canonical skills live in `.agents/skills/`.
- Mirror skills to `.claude/skills/` and `.github/skills/` with `node scripts/sync-skills.mjs`.
- Run `node scripts/validate-skills.mjs`.
- Keep documentation, diagrams, examples, and templates consistent.
- Date technology reviews and cite primary sources.
