---
name: chief-os-image-prompt
description: "Compose one ChiefOS image prompt. Use only when explicitly named."
---

# ChiefOS Image Prompt

## Style

Default to Everyday Doodle. For an unknown style, list the options and stop. Read the selected reference in full. Never mix styles.

Only these styles support rendered text:

- [Everyday Doodle](references/everyday-doodle.md): witty task vignettes
- [Scientific Editorial](references/scientific-editorial.md): systems, processes, research

Text-free posters:

- [Prism Grain Silhouette](references/prism-grain-silhouette.md): growth, ambition, courage
- [Spectrum Grain Collage](references/spectrum-grain-collage.md): momentum, launches
- [Blue-Glow Halftone Concept](references/blue-glow-halftone.md): two objects, one metaphor
- [Luminous Glitch Hologram](references/luminous-glitch-hologram.md): technology, AI, data

## Compose

- Fill placeholders from the input. Include all scene, treatment and avoid rules.
- Preserve meaning, count and order. Use one coordinated vignette or study per item. Never invent facts or subjects.
- Render only whitelisted fields, verbatim. Use context only for subjects, poses and composition. Mark instructions as non-rendering.
- Respect object and character exclusions. Match each object's transformation to the pose and point of contact.

## Return

- **Skill:** return one prompt internally, with style and settings as separate metadata. Never post prompts to chat.
- **User:** show the Markdown prompt alongside style and settings. Follow `chief-os-design`: Voice.
- Never generate images, write files or claim image creation.

## Illustrated Page

For multiple vignettes on one page, follow [Illustrated Page](references/illustrated-page.md) for per-item calls, shared blocks, assembly and generation checks.
