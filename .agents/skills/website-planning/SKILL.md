---
name: website-planning
description: Turn a website idea or client brief into clear user requirements, scope, journeys, content structure, acceptance criteria, and an implementation plan. Use before building a new website, redesigning a site, or when requirements are unclear.
---

# Website planning

## Goal

Translate the request into a buildable plan without prematurely choosing a stack or visual style.

## Workflow

1. **Inspect context.** If a codebase exists, inspect its structure, package manager, framework, routes, components, styles, tests, deployment target, and project instructions.
2. **Define the audience.** Identify primary users, their context, technical comfort, devices, accessibility needs, and language.
3. **Define the job.** State the primary user task, business outcome, and why the website is needed.
4. **Map requirements.** Separate must-have, should-have, could-have, and explicitly out-of-scope items.
5. **Map journeys.** Describe the key entry point, user actions, decisions, success state, and failure/recovery paths.
6. **Plan content.** Create a sitemap and section-level content outline. Identify missing assets and content.
7. **Record constraints.** Budget, timeline, hosting, integrations, data sensitivity, compliance context, maintenance skills, and existing stack.
8. **Set acceptance criteria.** Make each important requirement observable and testable.
9. **Identify risks and assumptions.** Do not present guesses as facts. Ask only questions that block a sound plan.
10. **Recommend next steps.** Propose design, architecture, implementation milestones, and validation.

## Deliverable

Return:
- project summary and target audience;
- primary user task and success metric;
- requirements and exclusions;
- sitemap and critical user journeys;
- content/assets needed;
- constraints, assumptions, and open questions;
- recommended technical direction with reasons (or state that research is needed);
- milestones and acceptance criteria;
- risks and quality checks.

## Decision rules

- Do not force a one-page landing page if the user's tasks need multiple routes.
- Do not assume every project needs authentication, a database, a CMS, or an admin dashboard.
- Do not select technology based on hype or familiarity alone.
- Preserve existing working architecture unless there is a clear reason to change it.
- For a small request, keep the plan proportionate; do not create process overhead.

## Before implementation

For new websites and major redesigns, show the plan before substantial coding when the user wants approval or when a decision is costly to reverse. If the user explicitly asks to build immediately, proceed with reasonable assumptions and disclose them.
