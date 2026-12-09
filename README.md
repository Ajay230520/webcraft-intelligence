# WebCraft Intelligence

**An AI-ready website engineering, design, and visual communication framework.**

WebCraft Intelligence is a version-controlled system of skills, standards, visual rules, research practices, templates, and quality gates for building useful, distinctive, accessible, secure, and maintainable websites with AI coding agents.

It supports **Codex, Claude Code, Cursor, GitHub Copilot, and Gemini CLI** through portable skills and agent-specific discovery paths.

> The goal is not to make every website look the same. The goal is to help an agent make good decisions for the specific product, audience, constraints, and brand—and communicate those decisions clearly.

## What this framework provides

- **Engineering intelligence:** planning, architecture, implementation, testing, performance, security, and maintainability.
- **Design intelligence:** project-specific art direction, design tokens, typography, layout, interaction, and responsive behavior.
- **Documentation intelligence:** READMEs, architecture guides, ADRs, examples, contribution workflows, and visual docs.
- **Visual communication intelligence:** diagrams, illustrations, image art direction, attention hierarchy, and accessible visual explanations.
- **Agent skills:** focused workflows with explicit triggers, steps, decisions, and outputs.
- **Feedback loop:** convert validated user feedback into maintained framework improvements.

## Start here

1. Read [AGENTS.md](AGENTS.md) for repository-wide agent behavior.
2. Read [DESIGN.md](DESIGN.md) for this framework's visual language (reference only; do not impose it on client projects).
3. Review [framework architecture](docs/architecture.md) and [project workflow](docs/project-workflow.md).
4. Learn [documentation standards](docs/documentation-standards.md) and [visual communication](docs/visual-communication.md), [iconography](docs/iconography.md), and [the design brief template](templates/design-brief.md).
5. Set up agents using [the installation guide](docs/agent-setup.md).
6. Review [the research benchmark](docs/research-benchmark.md) for patterns observed in leading open-source projects.

## Interactive website guide

A friendly, step-by-step walkthrough is available in the repository's [interactive WebCraft guide](https://ajay230520.github.io/webcraft-intelligence/). It explains the framework's nine built-in skills, the nine external recommendations from the supplied website-skills PDF, agent setup paths, inspiration sources, a copyable starter prompt, and a launch checklist.

To publish it, enable **Settings → Pages → Build and deployment → Source: GitHub Actions** once. The workflow at `.github/workflows/deploy-pages.yml` deploys the root `index.html` whenever it changes on `main`. The first deployment may take a few minutes.

## Skills

Canonical skills live in `.agents/skills/`.

| Skill | Use it when |
|---|---|
| [website-planning](.agents/skills/website-planning/SKILL.md) | Turning a brief into requirements, journeys, scope, and a build plan |
| [frontend-design](.agents/skills/frontend-design/SKILL.md) | Creating visual direction, design tokens, and page composition |
| [frontend-engineering](.agents/skills/frontend-engineering/SKILL.md) | Implementing or refactoring production-quality frontend code |
| [technology-selection](.agents/skills/technology-selection/SKILL.md) | Choosing a stack, library, framework, or architecture |
| [website-quality-review](.agents/skills/website-quality-review/SKILL.md) | Auditing a website before handoff or release |
| [visual-storytelling](.agents/skills/visual-storytelling/SKILL.md) | Turning complex ideas and workflows into clear diagrams and visuals |
| [image-art-direction](.agents/skills/image-art-direction/SKILL.md) | Planning and reviewing image-generation assets |
| [documentation-engineering](.agents/skills/documentation-engineering/SKILL.md) | Creating useful, trustworthy technical documentation |
| [design-system-research](.agents/skills/design-system-research/SKILL.md) | Studying design references and producing project-specific design systems |

## The website workflow

```mermaid
flowchart TD
  A[Discover user and product needs] --> B[Research evidence and references]
  B --> C[Plan scope, journeys and architecture]
  C --> D[Art-direct visual language]
  D --> E[Engineer the experience]
  E --> F[Verify quality and accessibility]
  F --> G[Learn from user feedback]
  G --> B
```

## Core principles

1. User needs before trends.
2. Evidence before claims.
3. Stable before newest.
4. Distinctive, not decorative.
5. Accessible by default.
6. Mobile is a first-class experience.
7. No invented proof, metrics, testimonials, or product capabilities.
8. Quality is observable and reported honestly.
9. Respect existing project context.
10. Keep the framework current with dated, sourced reviews.
11. Guide attention ethically; never manipulate users with dark patterns.
12. Keep visuals accurate, purposeful, accessible, and editable where practical.

## Canva and visual assets

Canva can be used to create editable presentations, diagrams, posters, and social layouts. Image-generation tools are appropriate for artwork and illustrations. Keep essential copy, numbers, chart labels, and product UI editable whenever accuracy matters. See [visual communication](docs/visual-communication.md) and [the design brief template](templates/design-brief.md).

## Repository structure

```text
.agents/skills/       Canonical portable agent skills
.claude/skills/       Claude Code skill mirrors
.github/skills/       GitHub Copilot skill mirrors
docs/                 Architecture, workflow, research, visual and docs standards
references/           Official docs and curated resources
templates/            Reusable project and decision templates
checklists/            Release and review checklists
scripts/              Skill sync and validation utilities
AGENTS.md              Cross-agent repository instructions
DESIGN.md              Framework visual language
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Improvements should be evidence-backed, scoped, and tested. Do not copy third-party skills or documentation wholesale; link to them and write original guidance.

## License

MIT. See [LICENSE](LICENSE).
