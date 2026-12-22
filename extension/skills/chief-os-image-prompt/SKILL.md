---
name: chief-os-image-prompt
description: "Compose a prompt for one ChiefOS illustration in a selected style. Use only when explicitly named."
---

# ChiefOS Image Prompt

For a sequence or group of illustrations on one page, use `chief-os-illustrated-page` instead. A request for one item within that page still produces just one illustration prompt. A Dictionary pattern counts as one illustration.

## Style

Default to Doodle. For an unknown style, list the options and stop. Read the selected reference in full. Never mix styles.

Illustrations with optional text:

- [Doodle](references/doodle.md): real objects and ink characters
- [Science](references/science.md): illustrated systems, processes and research

Illustrations with required captions:

- [Dictionary](references/dictionary.md): green and apricot drawings, at least four words per caption

Text-free posters:

- [Prism](references/prism.md): grainy silhouettes and refracted light
- [Collage](references/collage.md): photo cutouts and vivid risograph grain
- [Halftone](references/halftone.md): two objects, one metaphor, blue glow
- [Cobalt](references/cobalt.md): blue ballpoint engraving, one red accent
- [Glitch](references/glitch.md): luminous holograms dissolving into pixels

Text-free illustrations:

- [Folk](references/folk.md): patterned acrylic landscapes
- [Macro](references/macro.md): luminous organisms up close
- [Storybook](references/storybook.md): playful mid-century gouache
- [Anime](references/anime.md): weathered places, dappled light
- [Ink](references/ink.md): scratchy black lines, one bright detail

Design studies with readable annotations:

- [Sketch](references/sketch.md): ink and watercolour, optional variations
- [Codex](references/codex.md): jewel-toned specimen with four circular details
- [Blueprint](references/blueprint.md): precise pen-and-wash cutaway
- [Inventor](references/inventor.md): playful retro-futurist inventions

## Compose

- Fill placeholders from the input. Include all scene and treatment rules.
- For PowerPoint, include the supplied subject bounds, clear areas and opaque background in the prompt. These override conflicting style directions to centre, crop or fill the frame. Keep the subject whole and reserved areas blank. Never draw layout guides.
- Preserve meaning, count and order. Use one coordinated vignette or study per item. Never invent facts or subjects.
- Keep context and instructions non-rendering. An empty whitelist or no-text request forbids lettering, numbers and label leaders. If the style requires captions, report the conflict and stop. Never imitate writing or add filler digits.
- If given a whitelist, render only those fields verbatim. Otherwise, add text only for required captions or short design-study labels based on visible features. Use numbers only for supplied values with their original units or exact counts of visible items.
- In design studies, quote each exact label in the prompt and specify which feature it points to. Omit unsupported annotations. Supplied typography overrides the style's lettering treatment.
- Respect object and character exclusions. Match each object's transformation to the pose and point of contact.

## Return

- **Skill:** return one prompt internally, with style and settings as separate metadata. Never post prompts to chat.
- **User:** show the Markdown prompt alongside style and settings. Follow `chief-os-design`: Voice.
- Never generate images, write files or claim image creation.
