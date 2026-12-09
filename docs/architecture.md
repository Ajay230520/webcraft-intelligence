# Framework architecture

## Design goals

1. One canonical source of truth for skills.
2. Portable skills using the open `SKILL.md` convention.
3. Agent-specific adapters only where required.
4. Progressive disclosure: short skill descriptions first, detailed instructions only when relevant.
5. Evidence-backed technology guidance with explicit review dates.
6. A feedback loop that converts repeated user pain into maintained guidance.

## Canonical and mirrored skill locations

Canonical skills live in `.agents/skills/<name>/SKILL.md`.

The sync script mirrors them to:
- `.claude/skills/` for Claude Code;
- `.github/skills/` for GitHub Copilot.

Codex, Cursor, and Gemini CLI can use the canonical `.agents/skills/` location according to their documented support. Agent discovery can vary by version and editor configuration; verify it in the target environment.

Do not hand-edit mirrored copies. Edit the canonical skill and run `node scripts/sync-skills.mjs`.

## Layers

| Layer | Responsibility |
|---|---|
| Instructions | Repository-wide behavior and non-negotiable quality rules |
| Skills | Task-specific workflows and decisions |
| Knowledge | Durable conceptual guidance and technology notes |
| References | Primary documentation, examples, and curated external resources |
| Templates | Repeatable project artifacts |
| Checklists | Observable release and review criteria |
| Feedback | Evidence from real use and maintenance priorities |

## Skill lifecycle

Draft → validate metadata → test on a representative task → review with human feedback → publish → monitor → revise or deprecate.

A skill should be removed or merged if it duplicates another skill, is not actionable, or cannot be maintained.

## Technology lifecycle

Use the technology radar statuses:
- **Adopt:** suitable default for a defined class of projects.
- **Trial:** promising; use selectively and record limitations.
- **Assess:** investigate before recommending.
- **Hold:** avoid for new work unless a documented constraint justifies it.
- **Retired:** no longer recommended; retain migration notes if useful.

A status is contextual, not a popularity ranking.
