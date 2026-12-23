# Visual Minutes Image Output

If one legible page is impossible, report the full breakdown and overflow in chat and stop. Never drop items, split files or deliver stale images.

## Item prompts

Call `chief-os-image-prompt` once per item, moments first. Never author prompts. Same style, empty artwork whitelist. Illustration-only context: full details, who drove or agreed, what the action unblocks. Show changes happening and actions pending. Pair each prompt with its unchanged capture fields.

## Page

Call `chief-os-illustrated-page` once. Title: meeting subject then local date. Keep exact wording and order: `Meeting recap` then `Next steps`. Omit empty sections and their labels. Each label gets a full-width left-aligned row with equal gaps above and below taller than the label. Space sections farther apart than items. No rails, connectors, ticks or decorative dots.

Send only the returned prompt to the generator. Replace `visual-minutes.png` in the output folder without backups or timestamped copies. Verify a new non-empty PNG: each item once in its section and source order, all captions, markers, owners and dates legible and correct. Report failures or unresolved defects instead of claiming success.
