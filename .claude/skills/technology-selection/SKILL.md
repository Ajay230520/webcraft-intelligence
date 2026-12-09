---
name: technology-selection
description: Evaluate and choose web frameworks, libraries, hosting, databases, animation tools, and developer tooling using project requirements and current evidence. Use when starting a project, adding a dependency, replacing a tool, or deciding whether a technology is outdated or suitable.
---

# Technology selection

## Principle

Choose the simplest maintained technology that satisfies the requirements and can be operated by the people responsible for the project. Newest is not automatically best.

## Gather requirements

Identify:
- rendering needs (static, client-rendered, server-rendered, hybrid);
- interactivity and data complexity;
- SEO and content publishing needs;
- authentication, authorization, and integrations;
- expected traffic and performance constraints;
- deployment environment and budget;
- team skills and maintenance horizon.

## Evaluate candidates

For each serious option, assess:
1. Fit for the required use case.
2. Current stable release and upgrade path.
3. Official documentation and migration guides.
4. Maintenance activity and release cadence.
5. Security advisories and dependency health.
6. License and commercial restrictions.
7. Accessibility and browser support.
8. Runtime, bundle, and hosting cost.
9. Ecosystem compatibility.
10. Lock-in, migration, and operational complexity.

## Research rules

- For version-sensitive decisions, consult official documentation and release notes.
- Prefer primary sources over blog posts and social media.
- Record the date checked and the exact versions/constraints verified.
- Distinguish verified facts from assumptions and personal preference.
- If current evidence is unavailable, label the recommendation provisional.
- Do not call a tool deprecated or insecure without authoritative evidence.

## Decision output

Provide a short comparison, recommended option, why it fits, trade-offs, alternatives rejected, migration/exit implications, and links to primary sources.

## Radar updates

Use the statuses in `docs/technology-radar.md`. Every change to status must include a review date and reason. Reassess when a major release, security issue, license change, or project constraint changes the decision.
