# PowerPoint Design System

16:9, 13.333 × 7.5 in (960 × 540 pt). Geometry in inches; type/strokes in points. Flat solid colours, generous space, consistent anchors. Prefer alignment and hairlines to [cards](#card-style). No shadows, gradients, bevels or 3D.

## Grid & Composition

- Editorial/diagrams: x=0.90 w=11.50. Left title y=0.46 h=1.45; centred hero y=1.19 h=1.72.
- Structured: centred title x=0.54 w=12.25 y=0.35 h=0.95. Optional centred subtitle/KPIs y=1.38 h=0.38–0.40. Content y=2.00–2.07 to 6.62–6.80; footer 6.81–7.15.
- Three columns: x=0.80/4.91/9.02 w=3.51; 0.60 gaps, 50% opacity hairlines x=4.61/8.72 y=1.72–7.00.
- Three cards: x=1.30/4.95/8.60 w=3.43 h=4.55 gap=0.22.
- Tables: x=0.50 w=12.33 or paired x=0.50/6.73 w=6.10 gap=0.13.

## Colours

- Sage #F5F7EF canvas/chips/tracks/gap nodes. White #FFFFFF cards/callouts/nodes/summary bars. Stone #DDDEDA active segment.
- Border #C9CCC2: outlines 0.75, hairlines 0.50, timeline spine 1.00. Dashed boundaries #B5B8AE 1.00.
- Topic #E2F1F9 also actors/icon badges/highlights. KPI #E1ECF7.
- Positive/scale mint: #E2FAE8 → #C4F6D0 → #9FF2B5. Risk/friction warm: #F6ECB4 → #FFD3C7 → #FEA28C.

### Text Ink Ramp

Primary #1A1A1A including pastels. Body #3F3F3F. Chip #5A5A5A. Muted #6B6B6B. Badge #7A7A7A. Note #8A8A8A. Inactive #9A9A9A. Never #000000.

### Progressive Connector Ramp

Five collinear 1.75 segments, final arrowhead only: #D9DBD3 → #C9CCC2 → #A9ADA3 → #8A8A8A → #3F3F3F.

## Typography

Installed only. Serif: Segoe Serif Display or Georgia. Default: Segoe UI Variable Display, Segoe UI or Arial; regular 12, primary, single spacing, tracking 0.

- Hero 44/title 36 serif, tracking -1.0. Mix regular with italic takeaway. Top anchor, vertical margins 0.118.
- Subtitle 18. KPI number 16 and pill heading 14–15 italic serif. KPI label 14.
- Body 12 body ink, 1.15 spacing. Editorial notes italic note/muted. Chips use chip ink.
- Eyebrows/headers 10.5–11 muted. Summary bar 11. Cells, legends and segments 10 minimum; legends muted. Bold only table highlights.

Sentence case, no bullets. Zero paragraph spacing and box margins unless specified.

## Pill System

RoundRect adj 0.5, outlined, vertically centred, horizontal padding 0.12–0.14 (0 centred).

|Pill|Height|Details|
|---|---|---|
|Topic/section/cover subtitle|0.35–0.40|Borderless|
|KPI/summary|0.38|Borderless, inline number and label|
|White callout|0.35–0.46|Primary ink|
|Sage chip|0.37|Recessed|
|Transparent badge|0.34|Badge 10.5|
|Track|0.36|Equal-width 0.28 segments, inactive transparent|
|White summary bar|0.34|y=6.81, secondary dashed (`dashStyle=4`)|

## Card Style

Only peer comparisons, frameworks and systems. White outlined RoundRect adj 0.05–0.06, padding 0.20. Equal heights, align tops. No nesting or corner dots.

Stack left 10.5 eyebrow (optional right badge), topic pill (15), lead, optional segments or 2×3 chips, body (4–5 lines max), bottom-aligned note footer (regular or italic). Keep the frame, each content row and footer separate for animation.
