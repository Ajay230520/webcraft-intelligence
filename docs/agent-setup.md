# Agent setup

## Canonical skills

All skills are maintained in `.agents/skills/`.

### Codex
Use the repository's `.agents/skills/` directory. Open the repository as the workspace and ask Codex to use the relevant skill.

### Cursor
Use the repository's `.agents/skills/` directory. If the current Cursor release or configuration does not discover it, configure the documented project skill location and verify discovery.

### Gemini CLI
Gemini CLI supports workspace skills. If discovery does not happen automatically in your installed version, use its documented skills install/link command and point it at the relevant skill directory.

### Claude Code
Run:
```bash
node scripts/sync-skills.mjs
```
This copies canonical skills into `.claude/skills/`.

### GitHub Copilot
Run:
```bash
node scripts/sync-skills.mjs
```
This copies canonical skills into `.github/skills/`.

## Validate

```bash
node scripts/validate-skills.mjs
```

After adding or editing a canonical skill, sync the mirrors and validate again.

Agent product support and discovery paths change. Check the official documentation linked in [official-docs.md](../references/official-docs.md) if a skill is not detected.
