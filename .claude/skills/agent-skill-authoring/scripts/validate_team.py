#!/usr/bin/env python3
"""Validate the LearningGame expert team in .claude/agents and .claude/skills.

Run from anywhere: python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
Exits 1 if there are errors.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
AGENTS = ROOT / ".claude" / "agents"
SKILLS = ROOT / ".claude" / "skills"
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
ORCH_SKILL = "team-orchestration"
COORDINATORS = {"orchestrator", "meta-agent"}
KNOWLEDGE = ROOT / "knowledge"
MODELS = {"opus", "sonnet", "haiku"}
BRAINS_DOC = ROOT / "docs" / "agent-brains.md"

errors, warnings = [], []


def parse_frontmatter(path):
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---\n"):
        return None, text
    end = text.find("\n---", 4)
    if end == -1:
        return None, text
    raw, body = text[4:end], text[end + 4:]
    try:
        import yaml  # type: ignore
        data = yaml.safe_load(raw) or {}
    except ImportError:
        data, key = {}, None
        for line in raw.splitlines():
            if line.startswith("  - ") and key:
                data.setdefault(key, []).append(line[4:].strip())
            elif ":" in line and not line.startswith(" "):
                key, val = line.split(":", 1)
                key, val = key.strip(), val.strip()
                if ": " in val and not val.startswith(('"', "'")):
                    errors.append(f"{path}: value of '{key}' contains ': ' and must be quoted")
                data[key] = val.strip('"') if val else []
    except Exception as exc:  # yaml error
        errors.append(f"{path}: YAML does not parse ({exc})")
        return {}, body
    return data, body


# ---- skills
skills = {}
for f in sorted(SKILLS.glob("*/SKILL.md")):
    fm, body = parse_frontmatter(f)
    if fm is None:
        errors.append(f"{f}: missing frontmatter (opening --- must be line 1)")
        continue
    name = fm.get("name") or f.parent.name
    if not NAME_RE.match(str(name)):
        errors.append(f"{f}: invalid skill name '{name}'")
    desc = str(fm.get("description", ""))
    if not desc:
        errors.append(f"{f}: missing description")
    if len(desc) + len(str(fm.get("when_to_use", ""))) > 1536:
        warnings.append(f"{f}: description + when_to_use over 1,536 chars (will be cut)")
    if len(body.splitlines()) > 500:
        warnings.append(f"{f}: SKILL.md over 500 lines")
    m = re.search(r"\*\*Used by:\*\*(.*)", body)
    used_by = set(re.findall(r"`([a-z0-9-]+)`", m.group(1))) if m else None
    skills[name] = dict(path=f, fm=fm, body=body, used_by=used_by, preloaded_by=set())

# ---- agents
agents = {}
personas = {}
desc_chars = 0
for f in sorted(AGENTS.glob("*.md")):
    fm, body = parse_frontmatter(f)
    if fm is None:
        errors.append(f"{f}: missing frontmatter (opening --- must be line 1)")
        continue
    name = fm.get("name")
    if not name:
        errors.append(f"{f}: missing name (file would be treated as documentation)")
        continue
    if not NAME_RE.match(str(name)):
        errors.append(f"{f}: invalid agent name '{name}'")
    if name in agents:
        errors.append(f"{f}: duplicate agent name '{name}'")
    if not fm.get("description"):
        errors.append(f"{f}: missing description")
    desc_chars += len(str(fm.get("description", "")))
    if not body.strip():
        warnings.append(f"{f}: empty system prompt")
    tools = fm.get("tools")
    tool_list = [t.strip() for t in tools.split(",")] if isinstance(tools, str) else (tools or [])
    if "Agent" in tool_list and name not in COORDINATORS:
        warnings.append(f"{f}: has the Agent tool; only coordinators should spawn subagents")
    sk = fm.get("skills") or []
    if isinstance(sk, str):
        sk = [s.strip() for s in sk.split(",") if s.strip()]
    if len(sk) > 32:
        warnings.append(f"{f}: more than 32 skills; only the first 32 are preloaded")
    for s in sk:
        if s not in skills:
            errors.append(f"{f}: preloads unknown skill '{s}'")
            continue
        if str(skills[s]["fm"].get("disable-model-invocation", "")).lower() in ("true", "yes", "on", "1"):
            errors.append(f"{f}: preloads '{s}', which sets disable-model-invocation (can't be preloaded)")
        skills[s]["preloaded_by"].add(name)
    model = str(fm.get("model", ""))
    if model not in MODELS:
        errors.append(f"{f}: model must be one of {sorted(MODELS)} (got '{model}')")
    if not (KNOWLEDGE / name / "README.md").is_file():
        errors.append(f"{f}: missing knowledge folder README at knowledge/{name}/README.md")
    if f"knowledge/{name}/" not in body:
        errors.append(f"{f}: system prompt doesn't tell the agent to read knowledge/{name}/")
    m = re.search(r"Your name is \*\*([^*]+)\*\*", body)
    persona = m.group(1).strip() if m else None
    if not persona:
        errors.append(f"{f}: missing personality section ('Your name is **Name**')")
    elif persona in personas:
        errors.append(f"{f}: persona name '{persona}' already used by {personas[persona]}")
    else:
        personas[persona] = name
    agents[name] = dict(path=f, skills=sk, model=model, persona=persona)

# ---- cross-checks
for name, s in skills.items():
    if s["used_by"] is None:
        if not s["preloaded_by"] and s["fm"].get("context") != "fork":
            warnings.append(f"{s['path']}: not preloaded by any agent and has no Used by line")
        continue
    if s["used_by"] != s["preloaded_by"]:
        missing = sorted(s["preloaded_by"] - s["used_by"])
        extra = sorted(s["used_by"] - s["preloaded_by"])
        errors.append(f"{s['path']}: Used by line out of sync (agents preloading it but not listed: {missing}; listed but not preloading: {extra})")
    if not s["preloaded_by"]:
        warnings.append(f"{s['path']}: no agent preloads this skill")
for name, s in skills.items():
    a = s["fm"].get("agent")
    if a and a not in agents:
        errors.append(f"{s['path']}: agent '{a}' does not exist")

if ORCH_SKILL in skills:
    directory = skills[ORCH_SKILL]["body"]
    for name in agents:
        if name not in COORDINATORS and f"`{name}`" not in directory:
            errors.append(f"{ORCH_SKILL}: team directory is missing agent '{name}'")
else:
    errors.append(f"missing skill '{ORCH_SKILL}'")

if KNOWLEDGE.is_dir():
    for d in sorted(p for p in KNOWLEDGE.iterdir() if p.is_dir()):
        if d.name not in agents:
            warnings.append(f"{d}: knowledge folder has no matching agent")
if BRAINS_DOC.is_file():
    brains = BRAINS_DOC.read_text(encoding="utf-8")
    for name, a in agents.items():
        row = next((l for l in brains.splitlines() if l.startswith("|") and f"`{name}`" in l), None)
        if row is None:
            errors.append(f"docs/agent-brains.md: no row for agent '{name}'")
        elif f"| {a['model']} |" not in row or (a["persona"] and a["persona"] not in row):
            errors.append(f"docs/agent-brains.md: row for '{name}' doesn't match its model ({a['model']}) or name ({a['persona']})")
else:
    errors.append("missing docs/agent-brains.md")

n = len(agents)
if not 10 <= n <= 50:
    errors.append(f"team has {n} agents; keep it between 10 and 50")
if desc_chars / 4 > 15000:
    warnings.append(f"agent descriptions total ~{desc_chars // 4} tokens (limit 15,000)")

print(f"Agents: {n}   Skills: {len(skills)}   Agent description size: ~{desc_chars // 4} tokens")
for w in warnings:
    print("WARNING:", w)
for e in errors:
    print("ERROR:", e)
print("OK" if not errors else f"{len(errors)} error(s)")
sys.exit(1 if errors else 0)
