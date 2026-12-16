# Visual Minutes Image

Use final [Meeting Capture](meeting-capture.md) fields unchanged. Add the meeting subject followed by its local date. If the content cannot fit legibly on one page, report the full breakdown and overflow in chat and stop. Never drop items, split files or deliver an old image.

## Compose

Call `chief-os-image-prompt` once per item, moments first. Use the same style and an empty artwork whitelist for every call. Keep each item's captions with its returned prompt. Never write prompts yourself.

- **Moment:** show the change as it happens. Below the art: marker, heading, display label, summary note.
- **Action:** show the next step still to be done. No marker.

## Assemble

Call `chief-os-illustrated-page` once with the template, meeting line, item prompts and captions. Use the page title role for the meeting line and section labels for the two bands. Send only the returned page prompt to the generator and verify a new, non-empty PNG.

- `{STYLE}`: selected style name.
- `{MEETING_LINE}`: verbatim. `{KEY_MOMENT_PROMPTS}` and `{FOLLOW_UP_PROMPTS}`: ordered prompts with their captions, separated by blank lines.

```
**Page**

Illustrate in {STYLE}. Top to bottom: meeting line, Meeting recap, Next steps. Only the meeting line and present section labels appear outside the items. Omit empty bands, their labels and space. No timeline rails, connecting lines, ticks or dots as layout decorations.

[shared page block and typography from chief-os-illustrated-page]

**Section labels**

Use exactly `Meeting recap` and `Next steps`. Each present label occupies a full-width row aligned left to the grid, with equal empty bands above and below, each taller than the label.

**Meeting recap**

One vignette per moment in timeline order, left to right then top to bottom. Use one row for 1–4, two rows for 5–8 (columns = half the count rounded up), then add rows of at most four. Align equal-width cells. Leave spare cells empty.

**Next steps**

One vignette per action in source order. Wrap after four per row. Align band edges and, where counts permit, columns with the moments. Leave spare cells empty.

**Composition**

Meeting: {MEETING_LINE}

Meeting recap:

{KEY_MOMENT_PROMPTS}

Next steps:

{FOLLOW_UP_PROMPTS}
```
