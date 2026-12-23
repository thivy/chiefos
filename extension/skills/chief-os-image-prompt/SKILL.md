---
name: chief-os-image-prompt
description: "Compose one illustration prompt in a selected style. Use only when explicitly named."
---

# ChiefOS Image Prompt

One item or Dictionary pattern counts as one illustration. For multiple illustrations use `chief-os-illustrated-page`.

## Shorthand

Accept natural language or leading flags followed by the subject. `--help`: list styles, shortest shortcuts, options and examples; stop.

- Style: `--` plus a unique prefix (2+ letters) or full name. On ambiguity, list matches and stop: `--co` → `--cob`, `--cod`, `--col`; `--in` → `--ink`, `--inv`.
- `--r W:H`, `--ratio W:H` or bare `W:H` immediately after the style flag. Simplify positive integer width:height in settings only (`--bl 9:6` = Blueprint, 3:2).
- `--space left:55%`: keep the left 55% blank, subject opposite. Accept left/right/top/bottom, 1–99%.
- `--no-text`: empty whitelist.
- `--slide`: 16:9, `--no-text`, opaque sage `#F5F7EF`, minimum 5% margins.

Explain unknown flags, invalid values, multiple styles or conflicting ratios (including `--slide`) and stop. Ask for a missing subject.

## Style

Default to Doodle. Unknown style: list options and stop. Read one reference fully; never mix styles.

Optional text:

- [Doodle](references/doodle.md): real objects, ink characters
- [Science](references/science.md): illustrated research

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

Annotated design studies:

- [Sketch](references/sketch.md): watercolour, optional variations
- [Codex](references/codex.md): specimen with four details
- [Blueprint](references/blueprint.md): precise cutaway
- [Inventor](references/inventor.md): playful machines

## Compose

- Fill placeholders. Preserve scene, treatment, meaning, count and order. One vignette or study per item. Never invent facts or subjects. Respect exclusions; match transformations to pose and contact.
- For PowerPoint, `--slide` or `--space`, include requested bounds, blank areas and background in the prompt, overriding conflicting style rules. Keep subjects whole without visible guides.
- Never render flags, context, instructions, imitation writing or filler digits. For no-text or an empty whitelist, omit lettering, numbers and leaders. If this conflicts with required captions, explain and stop.
- Render only whitelisted fields verbatim. Without a whitelist, allow only required captions or short design-study labels. Numbers require supplied values with original units or exact visible counts.
- Quote each design label and identify its visible target. Omit unsupported annotations. Supplied typography takes precedence.

## Return

- **Skill:** return one prompt internally with separate style and settings metadata, never in chat.
- **User:** Markdown prompt with style and settings per `chief-os-design` Voice.
- Never generate images, write files or claim image creation.
