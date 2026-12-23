---
name: chief-os-visual-minutes
description: "Turn one meeting transcript, recap or chat into an illustrated timeline and follow-up actions with owners and due dates."
---

# ChiefOS Visual Minutes

Use `chief-os-voice` for wording and local dates. Preserve source timing. Proceed without confirmation unless instructed to ask.

1. **Resolve one meeting** per [Meeting Capture](references/meeting-capture.md). Stop and explain if no recap, transcript or chat exists. Never infer facts from invitations, agendas, tone or attendance. Attribute only to named speakers.
2. **Build two collections** from evidence only: chronological moments, then actions in agreement order. Never move or reorder items for layout. If both are empty, report and stop.
3. **Report in chat before generation** using [image labels and wording](references/output-image.md). Include markers, owners and due dates, noting missing values. Report gaps, conflicts and merges separately.
4. **Generate one image** using `chief-os-illustrated-page` for page composition and the same reference for image-specific requirements. Replace `visual-minutes.png` in the output folder without backups or timestamped copies.
5. **Report** meeting, band counts, saved file or failure, and `chief-os-image-prompt` call count (one per item).
