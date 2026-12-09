---
name: documentation-engineering
description: Create, restructure, and review high-quality project documentation, READMEs, architecture guides, API references, tutorials, changelogs, and contribution workflows. Use when documenting a repository, feature, system, or open-source project.
---

# Documentation engineering

## Goal

Help a new reader understand, trust, run, evaluate, and contribute to a project.

## Workflow

1. Identify reader types and their top questions.
2. Inspect the real implementation, scripts, tests, configuration, and release state before documenting.
3. Design an information architecture with one canonical location per fact.
4. Write the README as the front door: summary, audience, quick start, evidence/demo, architecture, docs links, contribution, security, and license.
5. Separate concerns: AGENTS.md for agent behavior, DESIGN.md for visual rules, SKILL.md for repeatable agent tasks, ADRs for decisions, docs/ for explanations.
6. Include tested commands, prerequisites, expected output, troubleshooting, and OS differences.
7. Add Mermaid diagrams for complex architecture or sequences when useful.
8. Add examples that are accurate and runnable; mark placeholders clearly.
9. Link primary sources for version-sensitive claims and include review dates.
10. Validate links, commands, headings, diagrams, and consistency with actual code.

## Quality rules

- Prefer task-first headings and direct language.
- Avoid badge walls, unsupported superlatives, and vague marketing claims.
- Star counts and rankings require source and date; popularity is not proof of quality.
- Don't document planned functionality as if it already exists.
- Don't claim tests, benchmarks, or browser coverage that were not performed.
- Keep long reference material out of README; link to dedicated docs.

## Output

List files changed, intended readers, navigation improvements, tested commands, unverified claims, and maintenance triggers. Follow `docs/documentation-standards.md`.
