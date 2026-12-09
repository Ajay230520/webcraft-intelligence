# Contributing

Thanks for helping improve WebCraft Intelligence.

## What belongs here

- Original, reusable agent skills and engineering guidance.
- Evidence-backed technology decisions and dated reviews.
- Practical templates, checklists, and quality gates.
- User feedback that reveals a repeatable problem or improvement.

## Contribution process

1. Search existing skills and docs before adding a duplicate.
2. Explain the problem and who benefits.
3. Prefer focused changes over broad rewrites.
4. Cite official documentation for version-sensitive claims.
5. Include a review date for technology recommendations.
6. Run:
   ```bash
   node scripts/validate-skills.mjs
   node scripts/sync-skills.mjs
   ```
7. Summarize trade-offs and any unverified assumptions in the pull request.

## Skill authoring

Every skill must live in `.agents/skills/<skill-name>/SKILL.md` and include YAML frontmatter with:
- `name`: lowercase kebab-case, matching the directory name;
- `description`: what the skill does and when the agent should use it.

Keep skills task-oriented. Include triggers, workflow, decision points, quality checks, and expected output. Move lengthy domain references into a nearby `references/` file and link to it from the skill.

## Content and licensing

Write original explanations. Link to external projects and official docs rather than copying their content. Verify the license before including third-party code, assets, or text. Do not commit credentials, private customer data, or copyrighted material without permission.
