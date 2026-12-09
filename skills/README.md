# Repo skills

One copy of each skill, harness-neutral index. The files live under
`.claude/skills/` so Claude Code loads them natively. Cursor, Codex, Gemini,
OpenCode and Hermes read them from the same paths, so there is no second copy
to drift.

Estate-wide skills come from
[`Starlight-Intelligence/starlight-agent-skills`](https://github.com/Starlight-Intelligence/starlight-agent-skills)
and are not copied here.

| Skill | Path | Use when |
| --- | --- | --- |
| `agent-loop` | `.claude/skills/agent-loop/SKILL.md` | The loop every agent on this machine runs, in any harness. Use when starting a non-trivial task, when driving work autonomously across ma... |
| `agent-skills` | `.claude/skills/agent-skills/SKILL.md` | Addy Osmani's agent-skills 0.6.19 - 26 production engineering skills covering spec, plan, build, verify, review, ship. Vendored locally;... |
| `ambition` | `.claude/skills/ambition/SKILL.md` | Sets the size of the work before any work starts. Owns Altitude (the goal beyond the goal, as a three-rung ladder), Depth (the field's re... |
| `outside-judge` | `.claude/skills/outside-judge/SKILL.md` | Decides whether work is actually done, using something other than the model that did it. Applies when a claim of "fixed", "done", "shippe... |
| `pstack` | `.claude/skills/pstack/SKILL.md` | Lauren Tan's (poteto) pstack - 59 rigor skills and 24 principle playbooks, vendored locally. Makes an agent prove its own work instead of... |
| `spec-spine` | `.claude/skills/spec-spine/SKILL.md` | The single spec entry point. Turns a vague ask into a scope, a capability map and acceptance criteria that an outside judge can check. Us... |
| `voice` | `.claude/skills/voice/SKILL.md` | Apply the Vibeclubs voice system to any copy. Enforces the five-word vocabulary and the forbidden list. Use whenever you're writing or re... |

To add a repo-local skill, create `.claude/skills/<name>/SKILL.md` with `name`
and `description` front matter, then add a row here in the same PR.
