---
name: chief-os-illustrated-page
description: "Compose one image prompt for illustrated sequences, task grids or meeting recaps."
---

# ChiefOS Illustrated Page

Choose one `chief-os-image-prompt` style (default Everyday Doodle). Unknown: list styles and stop.

Reuse fresh prompts supplied for this page. Otherwise call once per item in order with style, context, exclusions and the scene's action, change or relationship. Vary focus, not identity.

Pass an empty artwork whitelist unless user and style allow annotations; then supply exact labels, targets and page typography. Text-free: no lettering or imitation writing. Report mandatory text conflicts and stop.

## Compose

For multi-item images, this skill owns the shared page composition. The caller supplies the page title, section labels and order, ordered item prompts, approved captions, and any page-specific layout constraints. Use those inputs to return one complete image prompt; do not ask the caller to provide or maintain a separate shared composition template.

Unless the caller specifies otherwise:

- Use a free-flowing illustrated journal composition, not a grid, dashboard, set of cards or panels. Guide the eye through items in source order using staggered placements, varied vignette silhouettes and generous, irregular whitespace.
- Keep each illustration and its captions together as a distinct, readable cluster. Do not overlap lettering or make an item's association ambiguous. Keep peer items comparably prominent without forcing identical footprints.
- Place captions beside or below their own scenes, following open space instead of a repeated caption baseline. An approved summary note may become a marginal callout once, with a short leader to a relevant detail in that item's scene; do not repeat or add wording.
- Keep leaders clear of text and other items. Never connect unrelated items or imply dependencies. Keep lettering horizontal, legible and outside the artwork; text-free styles also keep annotation marks outside the art.
- Preserve all caller-specified order, labels, wording, grouping and layout constraints. Skip empty sections unless the caller explicitly requires them. Do not invent text or content.

## Shared page block

**Page:** style, layout, order (default left to right, then down), section rules. Skip empty sections. Insert:

```
Clean magazine cover. Match background, palette, lighting and detail. Balance illustrations without panels, dividers or badges.

Unit: 2% of the shorter edge. Clear margins: 3 units all round. Leave 2 between items and 3 between groups. Measure visible edges including shadows. Keep gaps even; widen only for staggering or explicit instructions.
```

### Typography

Only with text. Include applicable roles from `chief-os-powerpoint/references/design-system.md`:

```
Render only approved fields, verbatim once per occurrence. New text in sentence case. Keep lettering on light space clear of art and leaders.

Leave 3 units below full-width titles and above and below section labels. Share adjacent gaps. Align captions beside or below their art, 1 unit away, half between fields.

Installed fonts, points scaled uniformly. Serif: Segoe Serif Display or Georgia. Default: regular Segoe UI Variable Display, Segoe UI or Arial, #1A1A1A, single spacing, zero tracking. No handwriting, bold or all caps.

Title/date/meeting: 36 serif (hero 44), tracking -1, italicise only the takeaway.
Section labels: 15 serif italic. Item headings: 14. Display labels/captions: 12.
Notes: 12, #3F3F3F, spacing 1.15. Markers 11 and diagram labels/legends 10: #6B6B6B.
```

## Return

**Composition:** insert text and prompts verbatim in group order. Check counts and placeholders. Fit art around wrapped text and gaps; report overflow rather than shrinking text or dropping items.

Never generate images or files.

- User: one Markdown prompt, style and settings per `chief-os-design` Voice.
- Skill: return one complete prompt, style and total item calls internally only. Caller sends only the prompt to the image generator, verifies a fresh nonempty image at the required destination and reports failures.
