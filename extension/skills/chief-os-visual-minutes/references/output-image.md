# Visual Minutes Image

Use final [Meeting Capture](meeting-capture.md) fields unchanged. Add the meeting subject followed by its local date. If the content cannot fit legibly on one page, report the full breakdown and overflow in chat and stop. Never drop items, split files or deliver an old image.

## Compose

Follow `chief-os-image-prompt`: Illustrated Page for calls, assembly and PNG verification. Never write prompts yourself. Call once per item, moments first, adding:

- **Moment:** tall vignette, object mid-event. Below art: marker, heading, display label, summary note.
- **Action:** compact square vignette, object poised to move to suggest unfinished work. No marker.

## Assemble

Fill the shared blocks and template:

- `{SCRIPT_TEXT}`: the meeting line, section labels and vignette headings. `{SANS_TEXT}`: markers, display labels and summary notes.
- `{LARGE_SIZE}`: the meeting line and section labels share one larger size. `{ACCENT_TEXT}`: the meeting line.
- `{EXTRA_DECORATION}`: `, timeline rails, connecting lines, ticks, or dots as layout decorations`. `{BAND_RULE}`: empty.
- `{OUTSIDE_TEXT}`: `Only the meeting line and present section labels appear`.
- `{MEETING_LINE}`: verbatim. `{KEY_MOMENT_PROMPTS}` and `{FOLLOW_UP_PROMPTS}`: ordered prompts separated by blank lines.

```
**Page**

16:9 horizontal, Everyday Doodle on warm paper. Top to bottom: meeting line, Meeting recap, Next steps. Omit empty bands, their labels and space.

[shared blocks from Illustrated Page]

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
