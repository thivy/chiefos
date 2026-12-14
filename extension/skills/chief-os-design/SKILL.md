---
name: chief-os-design
description: "Supply ChiefOS voice, palette and card rules only when named by a skill or user."
---

# ChiefOS Design

Read only the requested capabilities. Never run workflows, create files or send anything.

- [Voice](references/conventions.md): ASD-STE100 wording and formatting for ChiefOS text. Callers set wording for user-authored content such as decks.
- [Palette](references/palette.md): colours for web, email and slides.
- [Card](references/card.md): surfaces, parts and order across media.

Reference capabilities by name, never copy their values. Specify only differences and local layout: `rem` for web, inline pixels and `em` for email, inches and points for slides.
