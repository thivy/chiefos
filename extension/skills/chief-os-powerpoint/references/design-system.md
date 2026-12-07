# PowerPoint Design System

The binding editorial style for every deck: canvas, colours, typography, font spacing, layout tokens, pills, cards, tables and diagram primitives. Layout and composition are free within it.

## Principles

- 16:9 widescreen canvas, `13.333 × 7.5 in` (`960 × 540 pt`), on a solid `#F5F7EF` sage-paper background across every slide.
- Flat editorial craft: **zero drop shadows, zero gradients, zero 3D/bevels**. Depth comes from `#FFFFFF` surfaces on `#F5F7EF` with crisp `0.75 pt` `#C9CCC2` borders.
- Quiet typographic hierarchy: pair `Segoe Serif Display` (mixed Regular + Italic with tight `-1.0 pt` tracking on display titles) with `Segoe UI Variable Display` (regular weight; no heavy bold headings).
- Use hierarchy, alignment, hairline rules, pills and white space before heavy containers. Cards only where structured peer comparison or system grouping is meaningful, in the [card style](#card-style).
- Never stretch images, logos, icons or charts. Nothing overlaps unintentionally or leaves the safe area. Keep all content editable.

## Tokens

| Token | Value | Token | Value |
| --- | ---: | --- | ---: |
| `canvas` | 13.333 × 7.5 in | `pill-radius` | full pill (`adj = 0.5`) |
| `margin-editorial-x` | 0.90 in | `card-radius` | subtle (`adj = 0.05–0.06`) |
| `margin-structured-x` | 0.54 in (0.50 in tables) | `card-padding` | 0.20 in |
| `title-top-editorial` | 0.46 in (`h = 1.45 in`) | `pill-padding-x` | 0.12–0.14 in (`0 in` top/bottom) |
| `title-top-centered` | 0.35 in (`h = 0.95 in`) | `pill-height` | 0.34–0.46 in |
| `hero-title-top` | 1.19 in (`h = 1.72 in`) | `column-gap-editorial` | 0.60 in (with vertical rule) |
| `footer-legend-y` | 6.81–7.15 in | `card-gap` | 0.22 in |
| `line-hairline` | 0.50 pt (tables, column rules) | `line-border` | 0.75 pt (cards, pills, containers) |
| `line-structural` | 1.00 pt (dashed frames, timelines) | `line-connector` | 1.25–1.87 pt (arrows, callouts) |

## Colours

All hex values are solid; no gradients or colour shadows. Never use pure `#000000` for text.

### Canvas, Surfaces & Borders

| Role | Name | Hex | Use |
| --- | --- | --- | --- |
| `canvas` | Sage Paper | `#F5F7EF` | Slide background (all slides), recessed chip pills, segmented-control tracks, muted timeline nodes |
| `surface` | Pure White | `#FFFFFF` | Cards, inner system panels, callout pills, bottom summary bars, standard timeline nodes |
| `surface-active` | Stone | `#DDDEDA` | Active segment inside a `#F5F7EF` segmented control |
| `border` | Sage Hairline | `#C9CCC2` | `0.75 pt` card/pill outlines; `0.50 pt` horizontal table rules & vertical column dividers (50% opacity for column hairlines); `1.00 pt` timeline spines; `0.75 pt` dashed secondary summary pills |
| `boundary-dashed` | Muted Sage | `#B5B8AE` | `1.00 pt` dashed outer grouping/architecture boundary frame |

### Text Ink Ramp

| Role | Hex | Use |
| --- | --- | --- |
| `ink-primary` | `#1A1A1A` | Display titles, pill headings, KPI pills, lead lines, callout pills, table body cells, active segments |
| `ink-body` | `#3F3F3F` | Multi-line body paragraphs, card descriptions, timeline labels, curved callout arrows (`1.87 pt`), primary flow arrowheads (`1.75 pt`) |
| `ink-chip` | `#5A5A5A` | Recessed chip pill labels inside cards/diagrams |
| `ink-muted` | `#6B6B6B` | Eyebrows, column labels, table headers, legend labels, diagram captions |
| `ink-badge` | `#7A7A7A` | Outlined badge pill text |
| `ink-note` | `#8A8A8A` | Editorial italic notes/takeaways, card footers, secondary flow arrows (`1.25 pt`), timeline node rings (`1.00 pt`) |
| `ink-inactive` | `#9A9A9A` | Inactive segmented-control labels |

### Accent Pills & Semantic Heatmap Ramps

Text on any pastel accent fill is always `#1A1A1A`.

| Role | Hex | Use |
| --- | --- | --- |
| `accent-pill` | `#E2F1F9` | Primary topic/section pills, diagram actor circles, icon badges, highlighted timeline nodes, cover subtitle pill |
| `accent-kpi` | `#E1ECF7` | Top KPI / summary pills above tables and data views |
| `positive-low` | `#E2FAE8` | Positive / scale heatmap — low tier |
| `positive-mid` | `#C4F6D0` | Positive / scale heatmap — medium tier |
| `positive-high` | `#9FF2B5` | Positive / scale heatmap — high tier |
| `warm-low` | `#F6ECB4` | Caution / friction heatmap — low tier (soft yellow) |
| `warm-mid` | `#FFD3C7` | Caution / friction heatmap — medium tier (soft peach) |
| `warm-high` | `#FEA28C` | Caution / friction heatmap — high tier (coral) |

### Progressive Connector Ramp

For directional multi-segment flow arrows (fade-in motion from source to system), step five collinear `1.75 pt` segments in order:
`#D9DBD3` → `#C9CCC2` → `#A9ADA3` → `#8A8A8A` → `#3F3F3F` (final segment carries the arrowhead).

## Typography

Installed fonts only; no remote or packaged fonts.

- **Display Serif — `Segoe Serif Display`** (fallback: `Georgia`): used for hero titles, slide titles, topic pills, and KPI numbers. **Never bold.** On hero (`44 pt`) and slide (`36 pt`) titles, set **letter-spacing to `-1.0 pt`** and **mix Regular + Italic within the same title** so the contrasting or concluding phrase is italicised.
- **UI & Body Sans — `Segoe UI Variable Display`** (fallback: `Segoe UI`, `Arial`): used for subtitles, body copy, callout pills, eyebrows, cards, diagrams, legends and tables. **Regular weight by default** (`Bold = false`); reserve **Bold exclusively for highlight/status cells in data tables** (`10 pt Bold`). Hierarchy comes from size, serif-vs-sans pairing, italic accents and the ink tone ramp — not bolding.

| Role | Size | Font & Style | Letter Spacing | Line Spacing | Colour |
| --- | ---: | --- | ---: | ---: | --- |
| `hero-title` | 44 pt | `Segoe Serif Display` Regular + Italic | `-1.0 pt` | `1.0×` | `#1A1A1A` |
| `slide-title` | 36 pt | `Segoe Serif Display` Regular + Italic | `-1.0 pt` | `1.0×` | `#1A1A1A` |
| `subtitle` | 18 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#1A1A1A` |
| `kpi-number` | 16 pt | `Segoe Serif Display` Italic | `0 pt` | `1.0×` | `#1A1A1A` |
| `pill-heading` | 14–15 pt | `Segoe Serif Display` Italic | `0 pt` | `1.0×` | `#1A1A1A` |
| `kpi-label` | 14 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#1A1A1A` |
| `body-lead` | 12 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#1A1A1A` |
| `body` | 12 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.15×` | `#3F3F3F` |
| `callout-pill` | 12 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#1A1A1A` |
| `chip-pill` | 12 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#5A5A5A` |
| `editorial-note` | 12 pt | `Segoe UI Variable Display` Italic | `0 pt` | `1.0×` | `#8A8A8A` / `#6B6B6B` |
| `eyebrow` / `table-header` | 10.5–11 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#6B6B6B` (`#7A7A7A` in outlined badges) |
| `summary-bar` | 11 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#1A1A1A` |
| `table-cell` / `legend` | 10 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#1A1A1A` (data), `#6B6B6B` (legend) |
| `table-highlight` | 10 pt | `Segoe UI Variable Display` **Bold** | `0 pt` | `1.0×` | `#1A1A1A` (on heatmap fill) |
| `segment-pill` | 10 pt | `Segoe UI Variable Display` Regular | `0 pt` | `1.0×` | `#1A1A1A` (active), `#9A9A9A` (inactive) |

### Paragraph & Text-Frame Spacing

- `SpaceBefore = 0 pt` and `SpaceAfter = 0 pt` everywhere. Separate paragraphs with a clean blank line or distinct positioned shapes rather than uneven paragraph spacing.
- **No PowerPoint bullet glyphs** (`bullet = none`). Express lists as clean separated lines, vertical node timelines, recessed chip pills or columns.
- Standalone text boxes use `0 in` margins (`marginL/R/T/B = 0`), except `36–44 pt` serif titles which use `0.118 in` top/bottom margin and top vertical anchor.
- All pill shapes use middle vertical anchor (`vAnchor = middle`), `0 in` top/bottom margin, and `0.12–0.14 in` left/right margin (or `0 in` when horizontally centered).
- Sentence case throughout; never shout in all caps.

## Grid & Composition

Two aligned safe frames share the `13.333 × 7.5 in` canvas:

1. **Editorial / Narrative / Diagram frame**: `x = 0.90 in`, width `11.50 in`. Left-aligned `36 pt` title at `y = 0.46 in` (`h = 1.45 in`). Cover hero title centered at `y = 1.19 in` (`h = 1.72 in`).
2. **Centered-Header / Structured / Table frame**: centered `36 pt` title at `x = 0.54 in`, width `12.25 in`, `y = 0.35 in` (`h = 0.95 in`). Optional centered `18 pt` subtitle or `#E1ECF7` KPI pill row at `y = 1.38 in` (`h = 0.38–0.40 in`). Content sits from `y = 2.00–2.07 in` down to `y = 6.62–6.80 in`, with bottom summary pills or colour-swatch legends at `y = 6.81–7.15 in`.

Common horizontal structures:
- **3-column editorial**: `x = 0.80, 4.91, 9.02 in` (`w = 3.51 in` each), separated by `0.50 pt #C9CCC2` vertical hairlines at `x = 4.61` and `8.72 in` (`y = 1.72–7.00 in`).
- **3-card comparison**: `x = 1.30, 4.95, 8.60 in` (`w = 3.43 in`, `h = 4.55 in`, `gap = 0.22 in`).
- **Tables**: full width `x = 0.50 in, w = 12.33 in`, or paired side-by-side tables `w = 6.10 in` (`x = 0.50` and `6.73 in`, `gap = 0.13 in`).

Keep to one primary message, generous `#F5F7EF` breathing room, and consistent repeated anchors across slides.

## Pill System

Full-pill rounded rectangles (`RoundRect`, `adj = 0.5`, no shadow) are the primary micro-container:

- **Topic / section pill**: fill `#E2F1F9`, no border, `h = 0.35–0.40 in`, `Segoe Serif Display 14–15 pt Italic #1A1A1A`.
- **KPI / summary pill**: fill `#E1ECF7`, no border, `h = 0.38 in`, inline mixed `Segoe Serif Display 16 pt Italic` (figure) + `Segoe UI Variable Display 14 pt Regular` (label) in `#1A1A1A`.
- **Callout / annotation pill** (over visuals or boundary frames): fill `#FFFFFF`, border `0.75 pt #C9CCC2`, `h = 0.35–0.46 in`, `Segoe UI Variable Display 12 pt Regular #1A1A1A`.
- **Recessed chip pill** (inside `#FFFFFF` cards/panels): fill `#F5F7EF`, border `0.75 pt #C9CCC2`, `h = 0.37 in`, `Segoe UI Variable Display 12 pt Regular #5A5A5A`.
- **Outlined badge pill** (card corner tag): transparent fill, border `0.75 pt #C9CCC2`, `h = 0.34 in`, `Segoe UI Variable Display 10.5 pt Regular #7A7A7A`.
- **Segmented control**: outer `#F5F7EF` track (`h = 0.36 in`, `0.75 pt #C9CCC2`), inner equal-width pills (`h = 0.28 in`, `10 pt`): active segment filled `#DDDEDA` with `#1A1A1A` text; inactive segments transparent with `#9A9A9A` text.
- **Bottom summary bar**: fill `#FFFFFF`, border `0.75 pt #C9CCC2` (solid or dashed `dashStyle = 4`), `h = 0.34 in`, `11 pt #1A1A1A`, aligned to the card columns above.

## Card Style

Use flat white cards (`RoundRect`, `adj = 0.05–0.06`, fill `#FFFFFF`, border `0.75 pt #C9CCC2`, **no shadow**, **no corner dots**) only for structured peer comparisons, system panels, or multi-part frameworks. Never nest a card inside a card (recessed `#F5F7EF` chip pills and segmented controls inside a white card are allowed).

Peer card anatomy (`padding = 0.20 in`, aligned top edges and equal heights):
1. **Top row**: muted eyebrow (`10.5 pt #6B6B6B`, left) + optional outlined badge pill (`10.5 pt #7A7A7A`, right).
2. **Topic pill**: `#E2F1F9` full pill with `Segoe Serif Display 15 pt Italic #1A1A1A`.
3. **Lead line**: `12 pt #1A1A1A`, `1.0×` line spacing.
4. **Optional indicator**: segmented-control pill track (`#F5F7EF` + `#DDDEDA` active state) or 2×3 grid of `#F5F7EF` recessed chip pills.
5. **Body**: `12 pt #3F3F3F`, `1.15×` line spacing, concise (at most 4–5 lines).
6. **Footer note**: `12 pt #8A8A8A` (regular or italic), bottom-aligned across peer cards.

Group each card's elements when animating or moving it with Morph.
