# Agent setup

## Skill locations in this repository

Canonical skills live in `.agents/skills/`.

The repository also commits mirrors for agents with a different documented project path:
- Claude Code: `.claude/skills/`
- GitHub Copilot: `.github/skills/`

Codex, Cursor, and Gemini CLI support the shared `.agents/skills/` location. Agent discovery may depend on product version, workspace trust, and settings.

## Codex

Open this repository as the workspace. Codex discovers project skills from `.agents/skills/`. Ask it to use the relevant skill or describe a task matching the skill's purpose.

## Cursor

Open this repository as the workspace. Cursor supports project skills under `.agents/skills/`. Check the current Cursor documentation if discovery differs in your installed version.

## Gemini CLI

Gemini CLI discovers workspace skills from `.agents/skills/` (an alias for its workspace skills location). In an interactive session, run:

```text
/skills list
```

If you have just added or changed a skill, run `/skills reload`.

## Claude Code

The project mirrors are committed under `.claude/skills/`. To refresh them after changing canonical skills, run:

```bash
node scripts/sync-skills.mjs
```

Claude Code can also use the standard project skills directory directly. Restart or refresh the session if new skills are not detected.

## GitHub Copilot

The project mirrors are committed under `.github/skills/`. To refresh them after changing canonical skills, run:

```bash
node scripts/sync-skills.mjs
```

## Validate and synchronize

```bash
node scripts/validate-skills.mjs
node scripts/sync-skills.mjs
```

Edit only canonical files in `.agents/skills/`; never hand-edit mirrors. After sync, review the mirrored diff before committing.

## Troubleshooting

- Confirm the repository root is the active workspace.
- Confirm the skill folder contains a file named exactly `SKILL.md`.
- Confirm the `name` field matches the folder name and the description clearly states when to use it.
- Check workspace trust and agent settings.
- Refresh the skill list or restart the agent session.
- Consult the official documentation linked in [official-docs.md](../references/official-docs.md), because support and discovery behavior can change.
