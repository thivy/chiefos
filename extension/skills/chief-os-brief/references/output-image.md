# Briefing Image Output

Read only `date` and `todo.items` from final briefing JSON. Generate one `artifact-image.png`, with one illustration per task in source order.

Call `chief-os-image-prompt` once per task in the same style with an empty artwork whitelist. Keep these approved captions with each returned prompt:

- Heading: exact `title`.
- Display label: 4–6 words, `Active` next action or `Completed` outcome.
- Summary note: one line, ≤12 words from `summary`, exact names and dates.

Pass Context (`status`, full `summary` and `recommendedAction`) for scene guidance only, never rendered. Zero tasks: date alone, no item calls. If tasks won't fit legibly, report failure; never drop tasks or shrink text.

Call `chief-os-illustrated-page` once with the date as the only page title and the task prompts and captions in order. Leave a full-width gap taller than the date line before the first task. With no tasks, request a date-only page. Send only its returned prompt to the image generator. Verify a new, non-empty PNG and report the `chief-os-image-prompt` call count.
