# PowerPoint Design System

16:9, 13.333 × 7.5 in (960 × 540 pt). Geometry in inches; type/strokes in points. Flat solid colours, generous space, consistent anchors. Prefer alignment and hairlines to [cards](#card-style). No shadows, gradients, bevels or 3D.

## Grid & Composition

- Editorial/diagrams: x=0.90 w=11.50. Left title y=0.46 h=1.45; centred hero y=1.19 h=1.72.
- Structured: centred title x=0.54 w=12.25 y=0.35 h=0.95. Optional centred subtitle/KPIs y=1.38 h=0.38–0.40. Content y=2.00–2.07 to 6.62–6.80; footer 6.81–7.15.
- Three columns: x=0.80/4.91/9.02 w=3.51; 0.60 gaps, 50% opacity hairlines x=4.61/8.72 y=1.72–7.00.
- Three comparison cards: x=1.30/4.95/8.60 w=3.43 h=4.55 gap=0.22.
- Three decision cards: x=0.83/4.87/8.91 y=2.05 w=3.59 h=3.67. One topic-blue action bar spans the row at y=5.95 h=0.50.
- Tables: x=0.50 w=12.33 or paired x=0.50/6.73 w=6.10 gap=0.13.
- Footer: optional source left, quiet page number right. No logos. Keep both clear of artwork.

## Colours

- Sage #F5F7EF canvas/chips/tracks/gap nodes. White #FFFFFF cards/callouts/nodes/summary bars. Stone #DDDEDA active segment.
- Border #C9CCC2: outlines 0.75, hairlines 0.50, timeline spine 1.00. Dashed boundaries #B5B8AE 1.00.
- Topic #E2F1F9 also actors/icon badges/highlights. KPI #E1ECF7.
- Categorical metric tiles and matching tags (fill/ink): green #D9ECCF/#416A32, lilac #DED5F2/#604A9C. Label each category.
- Positive/scale mint: #E2FAE8 → #C4F6D0 → #9FF2B5. Risk/friction warm: #F6ECB4 → #FFD3C7 → #FEA28C.

### Text Ink Ramp

Primary #1A1A1A including pastels. Body #3F3F3F. Chip #5A5A5A. Muted #6B6B6B. Badge #7A7A7A. Note #8A8A8A. Inactive #9A9A9A. Never #000000.

### Progressive Connector Ramp

Five collinear 1.75 segments, final arrowhead only: #D9DBD3 → #C9CCC2 → #A9ADA3 → #8A8A8A → #3F3F3F.

## Typography

Installed only. Serif: Segoe Serif Display or Georgia. Default: Segoe UI Variable Display, Segoe UI or Arial; regular 12, primary, single spacing, tracking 0.

- Hero 44/title 36 serif, tracking -1.0. Set the premise upright and italicise the payoff. Break at the thought, not mid-phrase. Top anchor, vertical margins 0.118.
- Subtitle 18. KPI number 16 and pill heading 14–15 italic serif. KPI label 14.
- Body 12 body ink, 1.15 spacing. Editorial notes italic note/muted. Chips use chip ink.
- Eyebrows/headers 10.5–11 muted. Summary bar 11. Cells, legends and segments 10 minimum; legends muted. Bold only table highlights or the action bar lead-in.

Sentence case, no bullets. Zero paragraph spacing and box margins unless specified.

## Rounded corners

Use editable PowerPoint `roundRect` shapes. Set the actual radius after sizing, not one adjustment for every shape:

- Cards, metric rows and dashed panels: 0.18 in. Decision cards: 0.25 in.
- Short numbered rows and metric tiles: 0.12 in. Code blocks: 0.06 in.
- Pills, badges, chips, tracks, active segments and summary bars: semicircular ends (half the height).

Recalculate on resize: `f = min(0.5, radius / min(width, height))` in matching units. Set the shape adjustment to `f`, or write DrawingML `adj` as `round(100000 × f)` (3.43 × 4.55 card: `val 5248`; pill: `val 50000`). Keep text boxes transparent and inset so all four arcs stay visible.

## Pill System

Outline unless borderless. Centre vertically. Use 0.12–0.14 horizontal padding, more for curved ends.

|Pill|Height|Details|
|---|---|---|
|Topic/section/cover subtitle|0.55|Topic blue, borderless|
|KPI/summary|0.38|Borderless, inline number and label|
|White callout|0.35–0.46|Primary ink|
|Sage chip|0.37|Recessed|
|Transparent badge|0.34|Badge 10.5|
|Track|0.36|Equal-width 0.28 segments, inactive transparent|
|White summary bar|0.34|y=6.81, secondary dashed (`dashStyle=4`)|

## Card Style

Use white cards with a fine Border outline on sage. Align peer tops, heights and internal baselines. No nested cards or corner dots.

- Comparison/system (padding 0.20): left eyebrow, optional right badge, topic pill, lead, optional segments or 2×3 chips, body (4–5 lines max), bottom-aligned note.
- Decision/resource (padding 0.30): 22 italic serif heading directly on white, muted timing or descriptor, concise body. Separate the action or resource rows with hairlines.

Keep frame, content rows and footer separate for animation.
