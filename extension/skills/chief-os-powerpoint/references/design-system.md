# PowerPoint Design System

## Principles

Binding style, flexible composition. Every slide: solid sage paper, 16:9 (`960 × 540 pt`), one message, generous space and consistent anchors. Prefer type hierarchy, alignment, hairlines and pills to containers. Use [cards](#card-style) selectively. Flat white surfaces and crisp borders only: no shadows, gradients, 3D or bevels. Keep content editable and within safe frames; avoid unintended overlap. Never stretch images, logos, icons or charts.

## Tokens

Dimensions and coordinates in inches, strokes and type in points.

|Token|Value|Token|Value|
|---|---|---|---|
|`canvas`|13.333 × 7.5|`pill-radius`|full, adj 0.5|
|`margin-editorial-x`|0.90|`card-radius`|adj 0.05–0.06|
|`margin-structured-x`|0.54 (tables 0.50)|`card-padding`|0.20|
|`title-top-editorial`|0.46, h 1.45|`pill-padding-x`|0.12–0.14|
|`title-top-centered`|0.35, h 0.95|`pill-height`|0.34–0.46|
|`hero-title-top`|1.19, h 1.72|`column-gap-editorial`|0.60 with vertical rule|
|`footer-legend-y`|6.81–7.15|`card-gap`|0.22|
|`line-hairline`|0.50 tables/columns|`line-border`|0.75 cards/pills/containers|
|`line-structural`|1.00 dashed frames/timelines|`line-connector`|1.25–1.87 arrows/callouts|

## Colours

Solid hex only; never `#000000` text.

### Canvas, Surfaces & Borders

- `canvas` Sage Paper `#F5F7EF`: all slides, chips, segmented tracks, muted nodes.
- `surface` Pure White `#FFFFFF`: cards, system panels, callouts, summary bars, standard nodes.
- `surface-active` Stone `#DDDEDA`: active segment.
- `border` Sage Hairline `#C9CCC2`: 0.75 outlines (dashed secondary summary pills), 0.50 horizontal table rules and vertical dividers (columns at 50% opacity), 1.00 timeline spines.
- `boundary-dashed` Muted Sage `#B5B8AE`: 1.00 dashed outer grouping/architecture frames.

### Text Ink Ramp

Use these `ink-` roles by suffix below.

- `ink-primary` `#1A1A1A`: titles, headings, KPIs, leads, callouts, data, active segments and all pastel fills.
- `ink-body` `#3F3F3F`: paragraphs, card descriptions, timeline labels, curved callouts (1.87), primary arrowheads (1.75).
- `ink-chip` `#5A5A5A`: recessed chip labels.
- `ink-muted` `#6B6B6B`: eyebrows, column labels, headers, legends, diagram captions.
- `ink-badge` `#7A7A7A`: outlined badge text.
- `ink-note` `#8A8A8A`: italic takeaways, card footers, secondary arrows (1.25), timeline rings (1.00).
- `ink-inactive` `#9A9A9A`: inactive segments.

### Accent Pills & Semantic Heatmap Ramps

- `accent-pill` `#E2F1F9`: topic/section and cover subtitle pills, actor circles, icon badges, highlighted nodes.
- `accent-kpi` `#E1ECF7`: KPI/summary pills above data.
- Positive/scale (mint): `positive-low` `#E2FAE8` → `positive-mid` `#C4F6D0` → `positive-high` `#9FF2B5`.
- Caution/friction (yellow, peach, coral): `warm-low` `#F6ECB4` → `warm-mid` `#FFD3C7` → `warm-high` `#FEA28C`.

### Progressive Connector Ramp

For source-to-system fade-in flow use five collinear 1.75 pt segments: `#D9DBD3` → `#C9CCC2` → `#A9ADA3` → `#8A8A8A` → `#3F3F3F`. Arrowhead on last segment only.

## Typography

Installed only, never remote or packaged. Serif = `Segoe Serif Display` (fallback `Georgia`), never bold. Sans = `Segoe UI Variable Display` (fallback `Segoe UI`, then `Arial`). Build hierarchy with size, pairing, italics and ink; Bold only for highlighted/status table cells.

Defaults unless overridden: Sans Regular (`Bold = false`), primary ink, 0 pt tracking, `1.0×` line spacing. In every hero and slide title mix Serif Regular + Italic (italicise contrast/conclusion), tracking `-1.0 pt`.

|Role|pt|Overrides|
|---|---|---|
|`hero-title` / `slide-title`|44 / 36|Title rules above|
|`subtitle`|18|—|
|`kpi-number` / `pill-heading`|16 / 14–15|Serif Italic|
|`kpi-label`|14|—|
|`body-lead` / `callout-pill`|12|—|
|`body`|12|body ink, `1.15×`|
|`chip-pill`|12|chip ink|
|`editorial-note`|12|Italic, note or muted|
|`eyebrow` / `table-header`|10.5–11|muted; badge ink in outlined badges|
|`summary-bar`|11|—|
|`table-cell` / `legend`|10|muted for legend only|
|`table-highlight`|10|Bold on heatmap fill|
|`segment-pill`|10|inactive ink when inactive|

### Paragraph & Text-Frame Spacing

- Sentence case, no all caps. `SpaceBefore = SpaceAfter = 0 pt`; separate paragraphs by blank lines or positioned shapes.
- `bullet = none`: use separate lines, node timelines, chips or columns.
- Standalone boxes: `marginL/R/T/B = 0`; 36–44 pt serif titles override top/bottom to 0.118 in and anchor top.
- Pills: `vAnchor = middle`, zero vertical margins; horizontal `pill-padding-x` or zero when centred.

## Grid & Composition

- **Editorial/narrative/diagram:** x 0.90, w 11.50. Left slide title at `title-top-editorial`; centre cover hero at `hero-title-top`.
- **Structured/table:** centre slide title at `title-top-centered`, x 0.54, w 12.25. Optional centred subtitle or KPI row y 1.38, h 0.38–0.40. Content y 2.00–2.07 to 6.62–6.80; summary pills/swatch legends at `footer-legend-y`.
- **Three editorial columns:** x 0.80, 4.91, 9.02; w 3.51. Vertical border hairlines x 4.61, 8.72; y 1.72–7.00.
- **Three comparison cards:** x 1.30, 4.95, 8.60; w 3.43, h 4.55, gap 0.22.
- **Tables:** full x 0.50, w 12.33; paired x 0.50 and 6.73, w 6.10, gap 0.13.

## Pill System

Full `RoundRect` (`adj = 0.5`); default outline 0.75 pt `#C9CCC2`. Apply typography roles above.

|Use|Fill|Height|Text / details|
|---|---|---|---|
|Topic/section|accent-pill|0.35–0.40|pill-heading; no border|
|KPI/summary|accent-kpi|0.38|inline kpi-number + kpi-label; no border|
|Annotation over visual/boundary|surface|0.35–0.46|callout-pill|
|Recessed chip in white panel/card|canvas|0.37|chip-pill|
|Outlined card corner badge|transparent|0.34|10.5 eyebrow, badge ink|
|Segmented track|canvas|0.36|equal-width h 0.28 segment-pills; active surface-active, inactive transparent|
|Bottom summary bar|surface|0.34|summary-bar; align to cards; solid or dashed (`dashStyle = 4`)|

## Card Style

Only for peer comparisons, system panels or multipart frameworks. White `RoundRect`, `adj = 0.05–0.06`, 0.75 pt `#C9CCC2` border, no shadows or corner dots. Never nest cards; chips and segmented controls allowed.

Peers: align tops, equal heights, 0.20 in padding. Stack:

1. Left 10.5 pt eyebrow, optional outlined badge right.
2. Topic pill (15 pt).
3. Body lead.
4. Optional segmented indicator or 2×3 recessed chip grid.
5. Body (at most 4–5 lines).
6. Bottom-aligned footer across peers: 12 pt note ink, Regular or Italic.

Group each card's elements for animation or Morph.
