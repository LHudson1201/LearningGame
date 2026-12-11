# Knowledge folders

Each expert agent has its own folder here: `knowledge/<agent-name>/`. The agent reads it **before every answer**, after the team-wide research in `docs/` is in view.

- **Add documents** to a folder to give that expert project-specific knowledge: decisions, contracts, standards documents, feedback, data summaries.
- **Shared research** belongs in `docs/`, not here.
- **Never store** children's or parents' personal information, passwords or API keys here. This folder is in git.
- Each folder's `README.md` says what belongs there.
- When the newest file conflicts with `docs/`, the agent uses the newer source and points out the conflict.

The agent names match the files in `.claude/agents/`. The `meta-agent` creates a folder for every new agent.
