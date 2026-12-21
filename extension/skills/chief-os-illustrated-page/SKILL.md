---
name: chief-os-illustrated-page
description: "Compose one image prompt for illustrated sequences, task grids or meeting recaps."
---

# ChiefOS Illustrated Page

## Compose

Use one style (default Everyday Doodle). If unknown, list options and stop.

Reuse this page's supplied prompts. For each missing scene prompt, call `chief-os-image-prompt` once in order with style, context, exclusions and the action, change or relationship. Keep identities consistent.

Default to an empty artwork whitelist. If user and style permit annotations, pass exact labels, targets and page typography. Text-free pages: no lettering or imitation writing. Report conflicts and stop.

## Shared page block

**Page:** use only supplied content. Specify style, layout, order and section rules. Honour caller constraints over layout defaults. Skip empty sections unless required.

For each scene, name and place five distinct miniature sketches and three smaller shapes based on its parts and patterns. Count existing details first. Use fewer to respect style, exclusions and available space. Details share the scene's caption and require no extra calls.

Include applicable directions:

```
Clean magazine cover. Stagger equally prominent scenes left to right, then down. Vary silhouettes without panels, dividers or badges. Match background, palette, lighting and detail.

Nest sketches inside forms. Scatter others along contours at quarter scale with lighter marks. Tuck shapes into bends. Vary the split by subject. Keep actions and lettering clear.

Unit: 2% of the shorter edge. Equal margins: 3 units. Leave 2 between items and 3 between groups. Measure from outer edges, including details, captions and shadows.
```

### Typography

For pages with text, include only the roles used:

```
Render only approved fields, verbatim once per occurrence. New wording uses sentence case.

Keep each scene and its text together as one image item: place its heading directly above its illustration and its caption directly below. An annotation belongs beside that same scene; keep it on plain light background and use a short leader to point to its exact detail. Never move item text to a shared page-wide heading, footer, legend or separate text block. A page title may sit above all items.

Keep text horizontal, readable and entirely outside illustrations, sketches, shapes, shadows and decorative marks. Reserve clear, plain light background within each item's own area for its heading, caption and annotations. Do not place text over artwork or patterned, textured or busy backgrounds. Keep padding around every line; if space is tight, rearrange or remove optional details rather than crowding or separating the text from its scene.

Leave 3 units below a page title and 1 unit between each heading, illustration, caption and annotation. Keep leaders clear of text and unrelated artwork.

Installed fonts, points scaled uniformly. Serif: Segoe Serif Display or Georgia. Default: regular Segoe UI Variable Display, Segoe UI or Arial, #1A1A1A, single spacing, zero tracking. No bold or all caps.

Title/date/meeting: 20 serif, tracking -1, italicise only the takeaway.
Section labels: 15 serif italic. Item headings: 14.
Display labels/captions: 12 pt regular Segoe Print (fallback Bradley Hand or Comic Sans MS). Keep handwriting legible.
Notes: 12, #3F3F3F, spacing 1.15. Markers 11 and diagram labels/legends 10: #6B6B6B.
```

## Return

**Composition:** compose each item as one group in reading order: heading, illustration and caption, with any annotation beside its own scene and a leader to its target. Keep the item's text on reserved plain light background next to its artwork; do not detach it into a page-wide text area or overlay it on the art. Check placeholders and counts for items, sketches and shapes. Remove optional shapes, then optional sketches. Report overflow rather than shrinking type, dropping content or separating text from its item.

Return one complete prompt. Never generate images or write files.

- User: Markdown prompt, style and settings in plain language.
- Skill: prompt, style and total item calls, internally only. The caller sends only the prompt to the generator, verifies a fresh nonempty image at the destination and reports failures.
