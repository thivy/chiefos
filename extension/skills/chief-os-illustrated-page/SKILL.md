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

Reserve a separate, sufficiently large plain light background area for every text field before placing artwork. Keep all text horizontal and entirely outside every illustration, sketch, shape, shadow and decorative mark; never overlay text on artwork or patterned, textured or busy backgrounds. Keep the entire text area clear, including padding around each line. If needed, rearrange or remove optional artwork to preserve this separation and legibility.

Leave 3 units below full-width titles and above and below section labels. Share adjacent gaps. Place captions beside or below their scene, 1 unit away, half between fields. A summary note may sit in the margin with a short leader to its own detail. Keep leaders clear of text and text-free artwork.

Installed fonts, points scaled uniformly. Serif: Segoe Serif Display or Georgia. Default: regular Segoe UI Variable Display, Segoe UI or Arial, #1A1A1A, single spacing, zero tracking. No bold or all caps.

Title/date/meeting: 20 serif, tracking -1, italicise only the takeaway.
Section labels: 15 serif italic. Item headings: 14.
Display labels/captions: 12 pt regular Segoe Print (fallback Bradley Hand or Comic Sans MS). Keep handwriting legible.
Notes: 12, #3F3F3F, spacing 1.15. Markers 11 and diagram labels/legends 10: #6B6B6B.
```

## Return

**Composition:** insert text and scene prompts verbatim in group order. Check placeholders and counts for items, sketches and shapes. Reserve plain text areas for wrapped text, then fit art around them without overlap. Remove optional shapes, then optional sketches. Report overflow rather than shrinking type, dropping content or placing text over artwork.

Return one complete prompt. Never generate images or write files.

- User: Markdown prompt, style and settings in plain language.
- Skill: prompt, style and total item calls, internally only. The caller sends only the prompt to the generator, verifies a fresh nonempty image at the destination and reports failures.
