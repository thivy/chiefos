# Motion for PowerPoint

## Slide Transitions

Fade between slides (0.7 s). Builds start automatically after the transition (t=0). No clicks or automatic slide advance.

## Timing and Triggers

Animation Pane: **With Previous** for every entrance. Use absolute delays from t=0 in one parallel sequence, never chain After Previous. Only:

- **Ascend** (0.50 s): fade in while rising about 10% of slide height (54 pt). Shorten travel to stay on-slide. Effect Options → Effect → Smooth end: 100%. No bounce or fly-ins.
- **Fade** (0.30 s): opacity only.

## Builds

Count cards `i` left to right and rows `j` top to bottom per card, both from zero. Group each row (label with tag, whole toggle) as one editable beat. Animate the frame separately, not the parent group.

|Element|Entrance|Start (s)|
|---|---|---|
|Title|Ascend|0.00|
|Subtitle|Fade|0.30|
|Card frame|Ascend|`C = 0.60 + 0.21 × i`|
|Content row|Ascend|`C + 0.28 + 0.05 × j`|
|Card footer or label|Fade|With that card's last row, or its frame if empty|
|Final summary or slide footer|Fade|2.25, last|

Skip absent roles without shifting delays. Everything else stays static. Simplify or split if the wave would exceed 2.55 s or start a row after the summary.

## Check

Write native `.pptx` effects. Verify starts, durations, grouping and smoothing in the Animation Pane. Check playback for clipping and completion in about 2.5 s. If unsupported, disclose and deliver static slides plus timings; no substitutes or duplicate slides.

## Reduced Motion

Slide Show → Set Up Slide Show → Show without animation.
