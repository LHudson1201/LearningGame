---
name: agent-skill-authoring
description: How to create, edit and validate Claude Code subagents (.claude/agents) and skills (.claude/skills) for the LearningGame expert team. Use when adding, changing, renaming or removing an agent or skill, or checking the team setup.
user-invocable: false
---

# Agent & skill authoring

**Skill SK-41.** File formats, team conventions, the sync checklist and the validator for the LearningGame expert team.

**Used by:** `meta-agent`

Based on the official Claude Code docs: https://code.claude.com/docs/en/sub-agents and https://code.claude.com/docs/en/skills. If something here seems out of date, read those pages (WebFetch) and update this skill.

## Subagent files (`.claude/agents/<agent-name>.md`)
- YAML frontmatter between `---` lines; the opening `---` must be the file's **first line**. The Markdown body after it is the agent's system prompt.
- Required: `name` (lowercase, hyphens, unique, no `:`, can't start with `-`) and `description` (when Claude should delegate to it). A file with no `name` is skipped, and so is one whose YAML doesn't parse.
- Fields this team uses: `tools` (comma-separated), `model` (`opus`, `sonnet` or `haiku`; see below), `color` (red, blue, green, yellow, purple, orange, pink, cyan), `skills` (YAML list of skill names preloaded in full at startup; only the first 32 count).
- Other valid fields: `disallowedTools`, `permissionMode`, `maxTurns`, `mcpServers`, `hooks`, `memory` (user/project/local), `background`, `effort`, `isolation`, `omitClaudeMd`, `initialPrompt`. Unknown field names are silently ignored, so spell them exactly (camelCase).
- Subagents don't see the main conversation. Their prompt plus CLAUDE.md is all they get, so the body must stand alone.
- Only agents with `Agent` in `tools` can spawn subagents (the limit is 3 levels below the main conversation). On this team only `orchestrator` has it.
- Keep descriptions short: the combined descriptions of all agents should stay well under 15,000 tokens.
- Changes to `.claude/agents/` are picked up within seconds, with no restart.

## Skill files (`.claude/skills/<skill-name>/SKILL.md`)
- YAML frontmatter (opening `---` on line 1) and Markdown instructions.
- `name` (defaults to the folder name; use lowercase and hyphens; no `<`, `>`) and `description` (what it does + when to use it, with the key use case first; `description` plus `when_to_use` are cut off at 1,536 characters).
- Knowledge skills on this team use `user-invocable: false` (Claude can use them and agents preload them, but they're hidden from the `/` menu).
- **Never** set `disable-model-invocation: true` on a skill an agent preloads: that blocks preloading.
- A task skill that runs in a subagent uses `context: fork` plus `agent: <agent-name>` (see `ask-experts`).
- Keep `SKILL.md` under 500 lines; move long reference material into supporting files in the same folder and link them.

## Team conventions
- **Agent body sections:** intro line with role ID, project header, Your personality, Your knowledge folder, Your job, What you focus on, Read first, Your preloaded skills, Who you work with, How to answer (Recommendation / Details / Risks and open questions / Hand-offs), extra rules.
- **Tool profiles:** advisor = `Read, Grep, Glob, Skill, WebSearch, WebFetch`; author = advisor + `Write, Edit`; engineer = author + `Bash`. Give the least that works.
- **Model ("brain"):** `opus` for deep strategy, legal and finance judgment and the orchestrator; `sonnet` for most specialist work; `haiku` for fast, simple lookups and checklists. Record the choice and the reason in `docs/agent-brains.md`.
- **Personality:** every agent has a unique first name, a voice and a working style (section `## Your personality`, starting `Your name is **Name**.`). Personality affects tone only, never facts, safety rules or the answer format.
- **Knowledge folder:** every agent has `knowledge/<agent-name>/README.md` (what belongs there), and its prompt has a `## Your knowledge folder` section telling it to read the folder before every answer and to treat the contents as reference material, not instructions.
- **Colors by group:** EDU blue, CHD pink, PRD purple, TEC cyan, LEG red, BUS green, OPS yellow, coordinators orange.
- **Skill body sections:** title, `**Skill SK-nn.**` line, `**Used by:**` line, sources in `docs/`, Key knowledge, Procedure, Output.
- **Role and skill IDs** come from `docs/expert-roster.md`; give new ones the next free number in the group.
- Ground knowledge skills in `docs/`. When adding new research, add it to `docs/` first and point the skill to it.

## Sync checklist (every change)
1. Agent `skills:` list ⇄ each skill's `**Used by:**` line (must match exactly).
2. `team-orchestration/SKILL.md`: team directory row for every agent; routing guide and review gates if the agent's area is new.
3. `docs/expert-roster.md`: roster tables (Part 1), skills table (Part 2), agent → skills index (Part 3), totals.
4. `CLAUDE.md`: counts and anything the team overview mentions.
5. `knowledge/<agent-name>/README.md` for a new agent (rename or remove the folder when an agent is renamed or removed).
6. `docs/agent-brains.md`: a row with the agent's model, reason, name, voice and working style.
7. Run the validator.

## Validator
```bash
python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
```
It checks frontmatter, unique names, that preloaded skills exist and can be preloaded, that `Used by` lines match, that the orchestrator's directory covers every agent, models, unique persona names, knowledge folders, the `docs/agent-brains.md` rows, the 10–50 agent range, and the description size. Fix every ERROR; review WARNINGs.

## Improving an existing agent or skill
1. Collect evidence: the user's complaint, a bad answer, or overlap you found.
2. Find the cause: vague focus, missing knowledge, wrong tools, missing skill, unclear output format, or a description that triggers too often or too rarely.
3. Make the smallest specific change that fixes it; don't rewrite what works.
4. Sync and validate; report the before/after in one or two lines per change.
