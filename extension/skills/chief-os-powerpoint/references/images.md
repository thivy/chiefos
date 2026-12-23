# Slide Images

Illustrate at most half the slides. One full-slide image (L01/L05/L06), one quiet motif (L01/L02/L03/L22) or separate gallery frames (L07). Record purpose. Use native objects or supplied files for evidence, charts, tables, diagrams, data, logos, screenshots, portraits and real people/products/places.

## Compose around the content

Reserve plain light space with padding for wrapped text, pills, callouts, charts and footer across builds. Fit subject, props and effects inside the largest free safe area, at least 5% from every edge. Reduce art, change layout or omit optional art.

Adapt these image percentages from top left:

- Split cover or challenge: clear left 55% for text and native rows; tall subject x 60–92%, y 8–92%, facing inward. Mirror for right text.
- Centred hero: clear through the subtitle (at least upper 35%); wide art x 8–92%, y 40–92% or lower. Reverse for bottom text.

For an ink-and-watercolour hero use Sketch with one expressive subject, teal washes and small orange accents. Keep captions, arrows, cards and pills editable in PowerPoint, never painted into the art.

## Generate and place

Call `chief-os-image-prompt` once per attempt in slide order. Pass one slide idea, one deck-wide style supporting text-free art (default Doodle), empty text whitelist, subject bounds, blank zones, continuous opaque canvas colour and previous objects/characters to exclude. No visible guides. Generate fresh art from the returned prompt; never author, edit, batch or reuse prompts.

Set opaque output and frame ratio in generator, not prompt. Fit proportionally without cropping, masking or stretching. Pad only with seamless matching background. Full-slide: 16:9 (1920 × 1080) at (0,0), 100% opaque behind editable objects, transition only. Store working images outside output.

## Check

Verify nonempty output, final ratio, full opacity, no checkerboard or lettering, whole subject and blank reserved zones. Recheck visibility and contrast on rendered slide. Refit placement errors; otherwise retry once via fresh call specifying fault and revised bounds. If unsuccessful, report and switch to text-led layout. Count retries.
