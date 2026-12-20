# Visual Minutes Image

Use final [Meeting Capture](meeting-capture.md) fields unchanged. Add the meeting subject followed by its local date. If the content cannot fit legibly on one page, report the full breakdown and overflow in chat and stop. Never drop items, split files or deliver an old image.

## Compose

Call `chief-os-image-prompt` once per item, moments first. Use the same style and an empty artwork whitelist for every call. Keep each item's captions with its returned prompt. Never write prompts yourself.

- **Moment:** show the change as it happens. Keep marker, heading, display label and summary note with the art.
- **Action:** show the next step still to be done. No marker.

## Assemble

Use a free-flowing illustrated journal layout, not a grid. Keep each item and its captions together and preserve an unambiguous reading order within each section. Summary notes may become artistic margin callouts using their approved wording, once only; keep all lettering outside the artwork.

Call `chief-os-illustrated-page` once with the template, meeting line, item prompts and captions. Use the page title role for the meeting line and section labels for the two bands. Send only the returned page prompt to the generator and verify a new, non-empty PNG.

- `{STYLE}`: selected style name.
- `{MEETING_LINE}`: verbatim. `{KEY_MOMENT_PROMPTS}` and `{FOLLOW_UP_PROMPTS}`: ordered prompts with their captions, separated by blank lines.

```
**Page**

Illustrate in {STYLE}. Arrange items as a loose, continuous sketchbook composition, not a grid, dashboard or set of cards. Top to bottom: meeting line, Meeting recap, Next steps. Only the meeting line and present section labels appear outside the items. Omit empty bands, their labels and space. No timeline rails, connecting lines between items, ticks or dots as layout decorations.

[shared page block and typography from chief-os-illustrated-page]

**Section labels**

Use exactly `Meeting recap` and `Next steps`. Each present label occupies a full-width row aligned left, with equal empty bands above and below, each taller than the label.

**Meeting recap**

One vignette per moment in timeline order. Guide the eye from the upper left to the lower right using staggered placements and irregular pockets of whitespace; make the reading order unambiguous.

**Next steps**

One vignette per action in source order, following the same free-flowing treatment and unambiguous reading order. Keep the sections distinct, with more space between them than between items.

**Layout and notes**

Vary vignette silhouettes and leave generous, irregular pockets of whitespace. Do not align items into rows or columns, repeat equal-sized cells, or enclose items in panels. Give peer items comparable prominence without making their footprints identical. Keep each illustration and its captions a distinct, readable cluster; never overlap text or make its item association ambiguous.

Place markers, headings, display labels and summary notes beside or below their own scenes, in field order and following the open space rather than a repeated caption baseline. Where useful, treat an approved summary note as a small marginal annotation with a short, hand-drawn leader pointing toward a relevant visible detail in its own scene. This replaces the ordinary summary caption; do not repeat it or add new words. Keep leaders out of text and other items; never connect unrelated items or imply dependencies. Keep lettering in the shared typography, horizontal and legible; the artistic quality comes from placement and drawn marks, not handwriting or imitation writing. For text-free styles, keep all annotation marks outside the artwork too.

**Composition**

Meeting: {MEETING_LINE}

Meeting recap:

{KEY_MOMENT_PROMPTS}

Next steps:

{FOLLOW_UP_PROMPTS}
```

Before delivery, inspect the generated image: every item appears once in its section and source order; captions, markers, owners and dates are legible, correct and clearly associated; outer margins are even, section labels have equal space above and below and caption gaps are consistent; the layout is visibly staggered rather than a disguised grid; any notes use only approved text and point to their own scenes. If a check fails, revise the page composition and regenerate before delivery. Report generation failures or unresolved defects rather than presenting the image as finished.
