# Open-source research benchmark

**Research date:** 2026-12-09  
**Scope:** Agent skills, frontend design, visual communication, engineering process, and repository documentation.

This is a qualitative study of public repositories and their README structures. GitHub stars are dynamic discovery signals, not quality scores. Rankings and third-party star snapshots can differ by collection date; do not hard-code counts into framework claims.

## Repositories reviewed

| Repository | Strong pattern observed | WebCraft lesson |
|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | Explains what a skill is, shows self-contained folders, points to official usage guidance, and distinguishes demonstration content from production guarantees. | Keep each skill self-contained with clear metadata, use cases, and limits. |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Opens with a clear engineering philosophy and short installation paths separated by agent. Emphasizes small, composable skills. | Prefer composable workflows and agent-specific setup instructions. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Uses a visible scope summary, feature counts, multilingual entry points, and installation guidance. | Show scope and how to adopt; keep quantitative claims current and verifiable. |
| [obra/superpowers](https://github.com/obra/superpowers) | Strong table of contents, multi-agent installation coverage, workflow explanation, philosophy, contribution and update guidance. | Document the whole lifecycle and how users keep the system current. |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | Leads with a clear visual identity, hero preview, demo links, concise capability summary, and multiple diagram types. | Use one strong visual, real demos, and a clear information hierarchy in README. |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Explains DESIGN.md as an agent-readable visual contract and separates visual language from coding-agent instructions. | Maintain DESIGN.md separately from AGENTS.md. |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Lists skills with trigger conditions and concrete categories of rules covered. | Every skill should state when to use it and what it checks. |
| [GitHub repository best practices](https://docs.github.com/en/repositories/creating-and-managing-repositories/best-practices-for-repositories) | Recommends README, license, contribution guidance, repository security, and branch hygiene. | Treat maintainability and contributor experience as first-class. |

## Patterns worth adopting

### 1. README as the front door
- State what the project does in plain language.
- Show a real diagram or screenshot early.
- Provide a working quick start.
- Link deeper docs instead of putting everything in README.

### 2. Skills as focused units
- One task per skill.
- Explicit trigger/use conditions.
- A repeatable process and concrete output.
- Validation and failure handling.
- Shared format with thin agent-specific adapters.

### 3. Separate operating instructions from visual rules
- AGENTS.md governs agent behavior and engineering constraints.
- DESIGN.md governs visual language and interface decisions.
- SKILL.md governs a repeatable task.

### 4. Demonstrate, don't only describe
- Include diagrams, examples, screenshots, and expected output.
- Keep source editable when practical.
- Clearly distinguish actual product evidence from illustrative mockups.

### 5. Treat trust as a product feature
- Explain limitations.
- Cite primary sources.
- Date technology research.
- Avoid fake badges, testimonials, metrics, and unsupported compatibility claims.

## What we should not copy

- Badge walls with no useful signal.
- Unmaintained star-count screenshots.
- Huge skills that mix unrelated jobs.
- Visuals that look impressive but obscure system behavior.
- Automatically installing third-party skills without reviewing scripts, permissions, licenses, and provenance.
- Treating star counts as a substitute for engineering review.

## Research links

- [Agent Skills specification](https://agentskills.io/specification)
- [GitHub repository best practices](https://docs.github.com/en/repositories/creating-and-managing-repositories/best-practices-for-repositories)
- [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
