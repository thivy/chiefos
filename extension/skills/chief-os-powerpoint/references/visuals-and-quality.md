# Visuals, Accessibility, and Quality

Use [design-system.md](design-system.md) tokens, type and components throughout. Dimensions and coordinates in inches, type and strokes in points.

## Images

Use one dominant image or structured gallery for evidence, context, scale or emotional relevance; never scatter thumbnails. Crop to cover without losing the subject; full bleed requires sufficient quality. Avoid text over detail; add a solid/translucent scrim if contrast requires. Illustrations only via `chief-os-image-prompt` per [images.md](images.md).

## Icons

Use `Segoe Fluent Icons` as separate labelled objects or beside text, never inline. Sizes: labels 16–20, content 24–32, pillars 40–48, rarely 64. Inherit colour; one style and weight per slide. No decorative bullets, emoji or mixed sets. Verify installation before export; use approved SVG or simple shape if missing, never a missing glyph.

## Charts, tables and diagrams

### Charts

- Match question: bars compare categories, lines show time, scatter shows relationships. Pie/doughnut only for simple shares with ≤5 categories.
- Highlight insight in `#1A1A1A`, positive `#9FF2B5` or caution `#FEA28C`; context `#C9CCC2` / `#DDDEDA`.
- Direct Sans labels (10–12), units, period, consistent precision. Start bar axes at zero or disclose exceptions; label secondary axes.
- No gauges, reflections, 3D, bevels, shadows or gradients.

### Tables

- Transparent cells on sage paper; horizontal top/bottom rules only (0.50 `#C9CCC2`). No vertical borders or zebra stripes.
- Use 11 pt `table-header`, 10 pt `table-cell`. Status/score/highlight column: 10 pt Bold `table-highlight` on the three-step warm risk/friction or mint positive/scale ramp.
- Centre KPI pill strip above data tables (y 1.38) and legend below (y 6.90; 0.16 × 0.13 swatches with 10 pt muted labels).

### Diagrams

Apply [design-system.md](design-system.md) primitives. Attach connectors to boundaries, size peers identically, keep labels horizontal and leave generous space between unrelated objects.

- **System:** transparent outer `RoundRect` (`adj = 0.06`, 1.00 dashed `#B5B8AE`), white callout pill straddling top, inner white system card (`adj = 0.06`) with recessed chips.
- **Actor/hub:** `#E2F1F9` circle (1.60 primary; 0.44 with 0.75 `#C9CCC2` border for inline icon badges), topic pill and 12 pt muted caption.
- **Directional flow:** five-segment [progressive connector ramp](design-system.md#progressive-connector-ramp) flanked by 12 pt Italic annotations in muted or note ink.
- **Secondary/output:** straight 1.25 `#8A8A8A` arrow (`begin=none`, `end=triangle`).
- **Editorial callout:** link white callout pill to visual detail with hand-drawn curved freeform stroke (1.87 `#3F3F3F`) and matching freeform chevron tip.
- **Vertical timeline:** 1.00 `#C9CCC2` spine, 0.14 circles with 1.00 rings. Fill/ring: standard white/note, muted gap canvas/border, highlighted accent-pill/note. Labels 12 pt body ink; muted steps 12 pt Italic note ink.

## Accessibility

Give meaningful images, charts and diagrams alt text; mark decorative objects decorative. Match reading and z-order: title, primary content, supporting content, footer. Ensure contrast (primary ink on canvas, white and all pastels); never convey meaning by colour alone. Use unique titles (hidden if visually absent), descriptive links, simple tables with header rows and captions or transcripts for embedded media.

## Delivery checks

Render every slide. Block export on unintended overlap, overflow, missing fonts or accessibility failure. Verify:

- Sage canvas, mixed Regular/Italic Serif titles (36–44, `-1.0 pt` tracking, never bold), Sans Regular except prescribed italics and 10 pt Bold table highlights. No shadows, gradients or bullet glyphs.
- Safe area respected except intended full bleed. Fonts resolve without substitution, icons render cleanly, images retain ratio and resolution.
- Charts and heatmap tables include labels, units, periods and swatch legends. Logical reading order, coherent title sequence, varied layouts, consistent flat style, editable content.
- Smooth Fade transitions (0.7 s); `chief-os-motion` builds (subtle Fade, Float In, Wipe); static dense tables unanimated. Fully readable without animation.
- One `chief-os-image-prompt` call per generated image; no rendered image text. No placeholders. Deliver the final `.pptx`, not just previews.
