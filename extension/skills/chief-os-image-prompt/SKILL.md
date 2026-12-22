---
name: chief-os-image-prompt
description: "Compose a prompt for one ChiefOS illustration in a selected style. Use only when explicitly named."
---

# ChiefOS Image Prompt

For a sequence or group of illustrations on one page, use `chief-os-illustrated-page` instead. A request for one item within that page still produces just one illustration prompt. A Two-Ink Picture Dictionary pattern counts as one illustration.

## Style

Default to Everyday Doodle. For an unknown style, list the options and stop. Read the selected reference in full. Never mix styles.

Illustrations with optional text:

- [Everyday Doodle](references/everyday-doodle.md): witty task vignettes
- [Scientific Editorial](references/scientific-editorial.md): systems, processes, research

Illustrations with required captions:

- [Two-Ink Picture Dictionary](references/two-ink-picture-dictionary.md): deep green and apricot drawings mixing outlines and solid shapes, each with a caption of at least four words

Text-free posters:

- [Prism Grain Silhouette](references/prism-grain-silhouette.md): growth, ambition, courage
- [Spectrum Grain Collage](references/spectrum-grain-collage.md): momentum, launches
- [Blue-Glow Halftone Concept](references/blue-glow-halftone.md): two objects, one metaphor
- [Cobalt Ballpoint Engraving](references/cobalt-ballpoint-engraving.md): dreamlike scale, contour hatching and one red accent
- [Luminous Glitch Hologram](references/luminous-glitch-hologram.md): technology, AI, data

Text-free illustrations:

- [Whimsical Folk-Art Acrylic](references/whimsical-folk-art-acrylic.md): patterned forms, rolling landscapes
- [Bioluminescent Macro Organism](references/bioluminescent-macro-organism.md): luminous living textures
- [Mid-Century Storybook Gouache](references/mid-century-storybook-gouache.md): playful picture-book vignettes
- [Nostalgic Anime Background Art](references/nostalgic-anime-background-art.md): weathered places, dappled light
- [Scratchy Ink with a Single Spot Colour](references/scratchy-ink-single-spot-colour.md): quiet moments, one bright detail

Design studies with readable annotations:

- [Concept Artist Sketch Page](references/concept-artist-sketch-page.md): ink and watercolour on ivory with optional variations
- [Natural History Codex](references/natural-history-codex.md): jewel-toned specimen with four circular details
- [Technical Blueprint Pen-and-Wash](references/technical-blueprint-pen-and-wash.md): one precise cutaway
- [Retro-Futurist Inventor Sketch](references/retro-futurist-inventor-sketch.md): playful hybrid inventions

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
