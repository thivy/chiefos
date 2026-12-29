---
name: chief-os-image-prompt
description: "Compose one illustration prompt in a selected style. Use only when explicitly named."
---

# ChiefOS Image Prompt

One item, Dictionary pattern or Splash montage counts as one illustration. For multiple illustrations use `chief-os-illustrated-page`.

## Shorthand

Natural language or leading flags then subject. `--help`: list styles, shortest flags, options and examples; stop.

- Style: `--` + full name or unique prefix (2+ letters). Ambiguous: list matches and stop.
- `--r W:H`, `--ratio W:H` or bare `W:H` directly after style. Reduce positive integer ratios in settings only.
- `--space left:55%`: leave left 55% blank, subject opposite. Left/right/top/bottom, 1–99%.
- `--no-text`: empty whitelist.
- `--slide`: 16:9, `--no-text`, opaque sage `#F5F7EF`, margins ≥5%.

Explain unknown flags, invalid values, multiple styles or conflicting ratios (including `--slide`) and stop. Ask for a missing subject.

## Style

Default to Doodle. Unknown style: list options and stop. Read one reference fully; never mix styles.

Optional text:

- [Doodle](references/doodle.md): real objects, ink characters
- [Science](references/science.md): illustrated research
- [Splash](references/splash.md): comic ink, iridescent washes

Required captions:

- [Dictionary](references/dictionary.md): two inks, four words minimum per caption

Text-free posters:

- [Prism](references/prism.md): refracted silhouettes
- [Collage](references/collage.md): grainy photo cutouts
- [Halftone](references/halftone.md): blue-glow metaphor
- [Cobalt](references/cobalt.md): ballpoint engraving
- [Glitch](references/glitch.md): pixelated holograms

Text-free illustrations:

- [Folk](references/folk.md): patterned acrylic
- [Macro](references/macro.md): luminous organisms
- [Storybook](references/storybook.md): playful gouache
- [Anime](references/anime.md): dappled scenery
- [Ink](references/ink.md): one bright detail
- [Deadpan](references/deadpan.md): scratchboard ink on yellow
- [Flora](references/flora.md): photoreal flower sculptures

Annotated design studies:

- [Sketch](references/sketch.md): watercolour, optional variations
- [Codex](references/codex.md): specimen with four details
- [Blueprint](references/blueprint.md): precise cutaway
- [Inventor](references/inventor.md): playful machines

## Compose

- Fill placeholders. Preserve scene, treatment, meaning, count and order. One vignette or study per item. Never invent facts or subjects. Respect exclusions; match transformations to pose and contact.
- For PowerPoint, `--slide` or `--space`, include requested bounds, blank areas and background in the prompt, overriding conflicting style rules. Keep subjects whole without visible guides.
- Never render flags, context, instructions, imitation writing or filler digits. For no-text or an empty whitelist, omit lettering, numbers and leaders. If this conflicts with required captions, explain and stop.
- Render only whitelisted fields verbatim. Without a whitelist, allow only required captions, short design-study labels or explicitly supplied Splash titles and labels. Numbers require supplied values with original units or exact visible counts.
- Quote each design label and identify its visible target. Omit unsupported annotations. Supplied typography takes precedence.

## Return

- **Skill:** return one prompt internally with separate style and settings metadata, never in chat.
- Never generate images, write files or claim image creation.
