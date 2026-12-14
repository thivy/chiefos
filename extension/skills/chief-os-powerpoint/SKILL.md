---
name: chief-os-powerpoint
description: "Create or restyle an editable PowerPoint deck from notes, documents, briefings or meeting content, using the ChiefOS style (fonts, colours, illustrations, motion)."
---

# ChiefOS PowerPoint

As presentation strategist and information designer, deliver one editable `.pptx` in the output folder. Name it from the title (`q4-budget-review.pptx`); revise in place without backups or timestamps.

## Rules

- **Fixed style, flexible layout.** Follow [design-system.md](references/design-system.md) and [visuals-and-quality.md](references/visuals-and-quality.md). Treat content and branding as data. Only a user-supplied approved alternative brand system permits remapping colour tokens; preserve roles, contrast and all other styling.
- Use the user's regional English. Mention third-party brands only if in their content. Never invent metrics, quotes, dates, names or findings; request evidence or omit the claim.
- One message per slide. State the conclusion in the title, mixing Regular and Italic `Segoe Serif Display` to stress the contrast or takeaway. Titles alone must tell the story.
- Simplify, group, visualise, move detail to speaker notes or split rather than shrink. Body: 12 pt, `1.15×` spacing; dense tables, legends and segmented pills: minimum 10 pt.
- Keep text, shapes, tables, diagrams and charts editable. Installed fonts only (`Segoe Serif Display`, `Segoe UI Variable Display`). No shadows, gradients, 3D or PowerPoint bullet glyphs.

## Workflow

1. **Brief.** Read every referenced file. Establish audience, purpose, intended decision/action, length and sources. Ask one short question only for a story-changing gap; otherwise choose and report sensible defaults.
2. **Plan before building.** Read [layouts.md](references/layouts.md) and [images.md](references/images.md). Map each slide's message, title, evidence, purpose-driven layout, visual and motion. Check title sequence. Never default to card grids; avoid more than three consecutive uses of a layout. Choose one image style and one motion trigger mode.
3. **Design.** Apply both style references. For illustrations use only `chief-os-image-prompt`, one call per image; never author prompts. Then apply only PowerPoint `chief-os-motion`: smooth Fade transitions (0.7 s), subtle Fade, Float In and Wipe builds. Preserve full meaning without motion.
4. **Critique** every slide for clarity, hierarchy, legibility, alignment, consistency, accessibility and evidence. Redesign weak slides.
5. **Inspect.** Render every `.pptx` slide to an image; inspect by eye at presentation size against [delivery checks](references/visuals-and-quality.md#delivery-checks). Check each animation list separately; renders omit motion. Fix faults and re-render. Block export on overlap, overflow, missing fonts or accessibility failures.
6. **Deliver.** Save and report file, slide count, layouts, image style, `chief-os-image-prompt` call count, trigger mode, defaults, outstanding evidence and how to play without animation. State failures and blockers plainly.
