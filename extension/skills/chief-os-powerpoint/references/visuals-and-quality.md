# Visuals, Accessibility, and Quality

Rules for images, icons, charts, diagrams and accessibility, plus the checks that gate delivery. Tokens and type come from [design-system.md](design-system.md).

## Images

- Use an image only for evidence, context, scale or emotional relevance. One dominant image or a structured gallery, never scattered thumbnails.
- Crop to cover, preserving the subject. Full bleed only when quality supports it. Never put text on a high-detail area; use a solid or translucent scrim when contrast needs it.
- Every illustration comes from `chief-os-image-prompt`, as [images.md](images.md) sets.

## Icons

Use the `Segoe Fluent Icons` font as separate objects with a label or nearby text, never inline with text. Sizes 16–20 pt (labels), 24–32 pt (content), 40–48 pt (pillars), 64 pt (rare). One style and weight per slide, inherited colour, no decorative bullets, no mixing with emoji or other icon sets. Make sure the font is installed before export; otherwise use an approved SVG or simple shape, never a missing-character box.

## Charts, tables and diagrams

### Charts
- Start from the analytical question. Bars for category comparison, lines for time, scatter for relationships; pie or doughnut only for simple part-to-whole with five categories or fewer.
- Highlight the key insight in `#1A1A1A` (or `#9FF2B5` / `#FEA28C` for positive/caution emphasis) and neutralise context series in `#C9CCC2` / `#DDDEDA`.
- Label data directly in `Segoe UI Variable Display` (`10–12 pt`); include units and period; consistent precision; bar axes start at zero (disclose any exception); no unlabelled secondary axis.
- **No 3D, bevels, reflections, drop shadows, gauges or gradient fills.**

### Tables
- Transparent cell backgrounds on the `#F5F7EF` canvas; **horizontal rules only** (`0.50 pt #C9CCC2` top and bottom borders, no vertical cell borders, no zebra striping).
- Header row: `Segoe UI Variable Display 11 pt Regular #6B6B6B`.
- Body cells: `Segoe UI Variable Display 10 pt Regular #1A1A1A`.
- Highlight / status / score column: `Segoe UI Variable Display 10 pt Bold #1A1A1A` on 3-step pastel heatmap fills — warm risk/friction ramp (`#F6ECB4` → `#FFD3C7` → `#FEA28C`) or mint positive/scale ramp (`#E2FAE8` → `#C4F6D0` → `#9FF2B5`).
- Pair data tables with a centered `#E1ECF7` KPI pill strip above (`y = 1.38 in`) and a centered bottom swatch legend (`0.16 × 0.13 in` swatches + `10 pt #6B6B6B` labels at `y = 6.90 in`).

### Diagrams
Diagrams explain structure cleanly using flat editorial primitives from [design-system.md](design-system.md):
- **System boundaries**: outer `RoundRect` (`adj = 0.06`, `1.00 pt #B5B8AE` dashed, transparent fill) with a top-straddling `#FFFFFF` full-pill label (`0.75 pt #C9CCC2`, `12 pt #1A1A1A`) and an inner `#FFFFFF` panel (`adj = 0.06`, `0.75 pt #C9CCC2`) holding `#F5F7EF` recessed chip pills (`12 pt #5A5A5A`).
- **Actor / hub nodes**: `#E2F1F9` circle (`1.60 in` primary node, or `0.44 in` with `0.75 pt #C9CCC2` for inline icon badges) paired with a `#E2F1F9` serif-italic pill (`14–15 pt #1A1A1A`) and `#6B6B6B` caption (`12 pt`).
- **Progressive directional flow arrows**: five collinear `1.75 pt` segments stepping `#D9DBD3` → `#C9CCC2` → `#A9ADA3` → `#8A8A8A` → `#3F3F3F` (arrowhead on the final segment), flanked by `12 pt Italic` annotations (`#6B6B6B` / `#8A8A8A`).
- **Secondary / output arrows**: `#8A8A8A` `1.25 pt` straight arrow (`begin=none`, `end=triangle`).
- **Editorial callout arrows** (over visuals): hand-drawn curved freeform stroke (`#3F3F3F`, `1.87 pt`) with a matching freeform chevron tip, linking `#FFFFFF` callout pills (`0.75 pt #C9CCC2`, `12 pt #1A1A1A`) to targets.
- **Vertical node timelines**: `1.00 pt #C9CCC2` vertical spine with `0.14 in` circles (`#FFFFFF` + `#8A8A8A` standard, `#F5F7EF` + `#C9CCC2` muted/gap, `#E2F1F9` + `#8A8A8A` highlighted) and `12 pt #3F3F3F` labels (`12 pt Italic #8A8A8A` for muted items).
- Connectors attach cleanly to boundaries, peer shapes share identical sizes, labels stay horizontal, and unrelated objects keep generous breathing room.

## Accessibility

Alt text on meaningful images, charts and diagrams (and decorative ones marked decorative). Reading order: title, primary content, supporting content, footer, with z-order matching. Sufficient contrast (`#1A1A1A` on `#F5F7EF`, `#FFFFFF`, `#E2F1F9`, `#E1ECF7` and all heatmap pastels); meaning never by colour alone. Unique slide titles (hidden where a visual slide lacks one). Descriptive link text. Simple tables with header rows. Captions or transcripts for embedded media.

## Delivery checks

Block export on overlap, overflow, a missing font or an accessibility failure. Before delivery, render every slide and confirm:

- Every slide uses the `#F5F7EF` canvas, `Segoe Serif Display` (Regular + Italic, `-1.0 pt` tracking on 36–44 pt titles, never bold) and `Segoe UI Variable Display` (regular weight except `10 pt Bold` table highlights), with zero drop shadows, zero gradients and zero bullet glyphs.
- Nothing overlaps unintentionally or crosses the safe area (except intended full-bleed visuals), fonts resolve without substitution, icons render cleanly, and images keep aspect ratio and resolution.
- Charts and heatmap tables show labels, units, periods and swatch legends; reading order is logical; titles tell the story in sequence; layouts are varied and flat-editorial styling is consistent; content stays editable.
- Transitions use smooth Fade (`0.7 s`) and animations match `chief-os-motion` (subtle Fade, Float In, Wipe; no animation on static dense tables); the deck reads fully with animation off.
- Every generated image came from a `chief-os-image-prompt` call and renders no text.
- No placeholder text remains. Deliver the final `.pptx`, not only previews.
