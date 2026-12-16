# Briefing Visual

Read only `date` and `todo.items` from final briefing JSON. Generate one `artifact-image.png`, one illustration per task in order.

Follow Illustrated Page: one `chief-os-image-prompt` call per task. Text whitelist:

- Heading: exact `title`.
- Display label: 4–6 words, `Active` next action or `Completed` outcome.
- Summary note: one line, ≤12 words from `summary`, exact names and dates.

Pass Context (`status`, full `summary` and `recommendedAction`) for scene guidance only, never rendered. Zero tasks: date alone, no calls. If tasks won't fit legibly, report failure; never drop tasks or shrink text.

Insert the shared page block including typography, even for a date-only page. Use the page title role for the date and item headings for task titles. Generate and verify the PNG, then report the `chief-os-image-prompt` call count.

- `{STYLE}`: requested style or skill default, the same for every task.
- `{LOCAL_DATE}`: briefing `date` verbatim.
- `{TASK_PROMPTS}`: returned prompts in order, separated by blank lines.

```
**Page**

Illustrate in {STYLE}. Flow tasks through one masonry grid in reading order. The date is the only page heading. Leave a full-width gap taller than the date line before the first task. With no tasks, render the date alone.

[shared page block from Illustrated Page]

**Composition**

Date: {LOCAL_DATE}

{TASK_PROMPTS}
```
