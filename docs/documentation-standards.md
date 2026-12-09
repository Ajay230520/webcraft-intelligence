# Documentation engineering standards

Documentation is part of the product interface. A repository should help a new reader understand, trust, run, evaluate, and contribute to the project.

## Documentation map

| Artifact | Primary question answered |
|---|---|
| README.md | What is this, why use it, and how do I start? |
| AGENTS.md | How should coding agents behave in this repository? |
| DESIGN.md | What should the product look and feel like? |
| SKILL.md | How should an agent perform a specific repeatable task? |
| docs/ | How does the system work and why? |
| ADR | Why was an important decision made? |
| CONTRIBUTING.md | How can someone contribute safely and effectively? |
| SECURITY.md | How should vulnerabilities be reported? |
| CHANGELOG.md | What changed between releases? |
| checklists/ | What must be verified before completion? |

## README structure

Use this order where appropriate:
1. Project name and one-sentence value proposition.
2. Status, license, supported platforms, and relevant badges.
3. Short visual overview or real screenshot/diagram.
4. Why it exists and who it helps.
5. Feature summary with concrete examples.
6. Quick start that actually works.
7. Architecture or workflow overview.
8. Configuration and usage.
9. Documentation links.
10. Contributing, security, license, and acknowledgements.

A new visitor should understand the project and its first useful action quickly. Avoid a badge wall, vague claims, and long introductory essays.

## Visual documentation

- Every complex architecture or multi-step workflow should be considered for a diagram.
- Use Mermaid for version-controlled flowcharts, sequence diagrams, ERDs and architecture maps.
- Use real screenshots for actual software states; label mockups as mockups.
- Provide a caption, context and alt text for each meaningful visual.
- Keep diagrams editable as source where possible.
- Don't encode essential information only in a screenshot or raster image.

## Technical writing

- Lead with the task or answer.
- Use direct headings that describe content.
- Provide prerequisites before commands.
- Explain expected output and common failures.
- Use tested commands and mark OS-specific instructions.
- Link to primary sources for version-sensitive claims.
- Mark assumptions, limitations, and last-reviewed dates.
- Keep examples minimal but complete.

## Trust and maintenance

- Badges must point to real status endpoints.
- Star counts and rankings must include a retrieval date and source; do not imply popularity equals quality.
- Keep release notes and migration guides current.
- Do not claim browser/device tests that were not performed.
- Remove stale screenshots and dead links.
