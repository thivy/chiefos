# Briefing Visual

Read only `date` and `todo.items` from final briefing JSON. Generate one `artifact-image.png`, one illustration per task in order.

Call `chief-os-image-prompt` once per task in the same style with an empty artwork whitelist. Keep these approved captions with each returned prompt:

- Heading: exact `title`.
- Display label: 4–6 words, `Active` next action or `Completed` outcome.
- Summary note: one line, ≤12 words from `summary`, exact names and dates.

Pass Context (`status`, full `summary` and `recommendedAction`) for scene guidance only, never rendered. Zero tasks: date alone, no item calls. If tasks won't fit legibly, report failure; never drop tasks or shrink text.

Use a free-flowing illustrated journal layout, not a grid. Keep each task and its captions together and preserve an unambiguous reading order. Summary notes may become artistic margin callouts using their approved wording, once only; keep all lettering outside the artwork.

Call `chief-os-illustrated-page` once with the template, date, task prompts and captions, even for a date-only page. Use the page title role for the date and item headings for task titles. Send only the returned page prompt to the generator. Verify a new, non-empty PNG, then report the `chief-os-image-prompt` call count.

- `{STYLE}`: requested style or skill default, the same for every task.
- `{LOCAL_DATE}`: briefing `date` verbatim.
- `{TASK_PROMPTS}`: returned prompts with their captions in order, separated by blank lines.

```
**Page**

Illustrate in {STYLE}. Arrange tasks as a loose, continuous sketchbook composition, not a masonry grid, dashboard or set of cards. The date is the only page heading. Leave a full-width gap taller than the date line before the first task. With no tasks, render the date alone.

[shared page block and typography from chief-os-illustrated-page]

**Layout and notes**

Guide the eye from the upper left to the lower right in task order using staggered placements, varied vignette silhouettes and generous, irregular pockets of whitespace. Do not align items into rows or columns, repeat equal-sized cells, or enclose tasks in panels. Give every task comparable prominence without making their footprints identical. Keep each illustration and its captions a distinct, readable cluster; never overlap text or make its task association ambiguous.

Place headings, display labels and summary notes beside or below their own scenes, following the open space rather than a repeated caption baseline. Where useful, treat an approved summary note as a small marginal annotation with a short, hand-drawn leader pointing toward a relevant visible detail in its own scene. This replaces the ordinary summary caption; do not repeat it or add new words. Keep leaders out of text and other tasks; never connect unrelated tasks or imply dependencies. Keep lettering in the shared typography, horizontal and legible; the artistic quality comes from placement and drawn marks, not handwriting or imitation writing. For text-free styles, keep all annotation marks outside the artwork too.

**Composition**

Date: {LOCAL_DATE}

{TASK_PROMPTS}
```

Before delivery, inspect the generated image: every task appears once in source order; captions are legible, correct and clearly associated; outer margins are even, the date has clear space below it and caption gaps are consistent; the layout is visibly staggered rather than a disguised grid; any notes use only approved text and point to their own scenes. If a check fails, revise the page composition and regenerate before delivery. Report generation failures or unresolved defects rather than presenting the image as finished.
