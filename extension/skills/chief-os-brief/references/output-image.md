# Briefing Visual

Read only `date` and `todo.items` from final briefing JSON. Generate one `artifact-image.png`, one illustration per task in order.

Call `chief-os-image-prompt` once per task in the same style with an empty artwork whitelist. Keep these approved captions with each returned prompt:

- Heading: exact `title`.
- Display label: 4–6 words, `Active` next action or `Completed` outcome.
- Summary note: one line, ≤12 words from `summary`, exact names and dates.

Pass Context (`status`, full `summary` and `recommendedAction`) for scene guidance only, never rendered. Zero tasks: date alone, no item calls. If tasks won't fit legibly, report failure; never drop tasks or shrink text.

Call `chief-os-illustrated-page` once with the template, date, task prompts and captions, even for a date-only page. Use the page title role for the date and item headings for task titles. Send only the returned page prompt to the generator. Verify a new, non-empty PNG, then report the `chief-os-image-prompt` call count.

- `{STYLE}`: requested style or skill default, the same for every task.
- `{LOCAL_DATE}`: briefing `date` verbatim.
- `{TASK_PROMPTS}`: returned prompts with their captions in order, separated by blank lines.

```
**Page**

Illustrate in {STYLE}. Flow tasks through one masonry grid in reading order. The date is the only page heading. Leave a full-width gap taller than the date line before the first task. With no tasks, render the date alone.

[shared page block and typography from chief-os-illustrated-page]

**Composition**

Date: {LOCAL_DATE}

{TASK_PROMPTS}
```
