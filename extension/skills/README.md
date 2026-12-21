# Skill boundaries

Each skill owns its `SKILL.md` and supporting files in its own folder. Keep
reference links within that folder so the skill remains portable and complete.

When a workflow needs behavior owned by another skill, invoke that skill by
name and pass the relevant task context. Do not link to, load, or depend on
another skill's reference files. Keep shared behavior in its owning skill.
