# WebCraft Intelligence

**An AI-ready website engineering framework.**

WebCraft Intelligence is a curated, version-controlled system of skills, standards, decision guides, templates, and quality gates for building useful, distinctive, accessible, secure, and maintainable websites with AI coding agents.

It is designed to support **Codex, Claude Code, Cursor, GitHub Copilot, and Gemini CLI** while keeping the core guidance portable.

> The goal is not to make every website look the same. The goal is to help an agent make good decisions for the specific product, audience, constraints, and brand.

## What this repository provides

- **Agent skills:** reusable workflows for planning, design, engineering, technology selection, and quality review.
- **Engineering standards:** practical guidance for accessibility, responsive behavior, performance, SEO, security, testing, and maintainability.
- **Technology radar:** a place to record stable, trial, deprecated, and rejected technologies with evidence and review dates.
- **Project workflow:** requirements → research → design plan → architecture → implementation → verification → handoff.
- **Feedback loop:** capture real user feedback and turn validated lessons into improvements.
- **Reusable references:** checklists, decision records, templates, and curated official documentation.

## Start here

1. Read [AGENTS.md](AGENTS.md) for the rules every coding agent should follow.
2. Review [the framework architecture](docs/architecture.md).
3. Read [the project workflow](docs/project-workflow.md).
4. Install the skills for your agent using [the installation guide](docs/agent-setup.md).
5. For a website request, invoke the `website-planning` skill first; then use the relevant implementation and review skills.

## Skills

Canonical skills live in `.agents/skills/`.

| Skill | Use it when |
|---|---|
| [website-planning](.agents/skills/website-planning/SKILL.md) | Turning a brief into requirements, scope, user journeys, and a build plan |
| [frontend-design](.agents/skills/frontend-design/SKILL.md) | Creating a distinctive visual direction, design system, and page composition |
| [frontend-engineering](.agents/skills/frontend-engineering/SKILL.md) | Implementing or refactoring production-quality frontend code |
| [technology-selection](.agents/skills/technology-selection/SKILL.md) | Choosing a stack, library, framework, or architecture |
| [website-quality-review](.agents/skills/website-quality-review/SKILL.md) | Auditing a website before handoff or release |

## Core principles

1. **User needs before trends.** Start with audience, tasks, context, and constraints.
2. **Evidence before claims.** Verify current APIs, versions, browser support, licensing, and maintenance status using primary sources.
3. **Stable before newest.** Prefer a maintained, compatible solution over novelty.
4. **Distinctive, not decorative.** Avoid generic layouts and gratuitous gradients, cards, animation, and 3D.
5. **Accessible by default.** Semantic HTML, keyboard support, contrast, focus visibility, and reduced-motion support are baseline requirements.
6. **Mobile is a first-class experience.** Test real responsive behavior, touch targets, content hierarchy, and performance.
7. **No invented proof.** Never fabricate testimonials, customer logos, metrics, certifications, or product capabilities.
8. **Quality is observable.** Run checks and report what was and was not verified.
9. **Respect project context.** Inspect existing code and conventions before proposing rewrites.
10. **Keep the framework current.** Date technology reviews and explain why guidance changed.

## Repository structure

```text
.agents/skills/       Canonical portable agent skills
docs/                 Framework architecture, workflow, radar, feedback
references/           Official docs and curated resources
templates/            Reusable project and decision templates
checklists/            Release and review checklists
scripts/              Skill sync and validation utilities
.github/              CI, contribution and issue templates
AGENTS.md              Cross-agent repository instructions
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Improvements should be evidence-backed, scoped, and tested. Do not copy third-party skill repositories or documentation wholesale; link to them and write original guidance.

## License

MIT. See [LICENSE](LICENSE).
