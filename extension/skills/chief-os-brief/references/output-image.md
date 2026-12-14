# Briefing Visual

Read only `date` and `todo.items` from final briefing JSON. Generate one `artifact-image.png`, one vignette per task in order.

Follow Illustrated Page: one `chief-os-image-prompt` call per task. Text whitelist:

- Heading: exact `title`.
- Display label: 4–6 words, `Active` next action or `Completed` outcome.
- Summary note: one line, ≤12 words from `summary`, exact names and dates.

Pass Context (`status`, full `summary` and `recommendedAction`) for scene guidance only, never rendered. Zero tasks: date alone, no calls. If tasks won't fit legibly, report failure; never drop tasks or shrink text.

Insert Illustrated Page shared blocks as shown, substituting below. Generate per Illustrated Page and report `chief-os-image-prompt` call count.

- `{SCRIPT_TEXT}`: the date and vignette headings. `{SANS_TEXT}`: display labels and summary notes.
- `{LARGE_SIZE}`: the date alone is larger. `{ACCENT_TEXT}`: the date.
- `{EXTRA_DECORATION}`: empty.
- `{BAND_RULE}`: `A full-width band of clear warm paper, taller than the date line itself, sits between the date line and the first row of vignettes and stays empty. `
- `{OUTSIDE_TEXT}`: `The date is the only text`.
- `{LOCAL_DATE}` is the briefing `date` verbatim; `{TASK_PROMPTS}` is every returned prompt in order, separated by blank lines.

```
**Page**

9:16 vertical, Everyday Doodle on warm paper. One continuous masonry fluid grid, with the date line above the vignettes. With no tasks, render the date alone.

[shared blocks from Illustrated Page]

**Composition**

Date: {LOCAL_DATE}

{TASK_PROMPTS}
```
