# Visual Minutes Image Output

Use final [Meeting Capture](meeting-capture.md) fields unchanged. The page title is the meeting subject followed by its local date. If the content cannot fit legibly on one page, report the full breakdown and overflow in chat and stop. Never drop items, split files or deliver an old image.

## Item prompts

Call `chief-os-image-prompt` once per item, moments first. Use the same style and an empty artwork whitelist for every call. Keep each item's captions with its returned prompt. Never write prompts yourself.

- **Moment:** show the change as it happens. Keep marker, heading, display label and summary note with the art.
- **Action:** show the next step still to be done. No marker.

## Page

Call `chief-os-illustrated-page` once with the meeting line as page title and two ordered sections: `Meeting recap` for moments in timeline order, then `Next steps` for actions in source order. Use exactly those section labels, each on a full-width left-aligned row with equal whitespace above and below, each gap taller than the label. Omit empty sections and their labels. Keep the sections distinct with more space between them than between items. Do not add timeline rails, connecting lines, ticks or decorative dots. Preserve the final Meeting Capture wording, including owners and due dates.

Send only the returned prompt to the image generator. Verify a new, non-empty PNG: every item appears once in its section and source order, with legible and correct captions, markers, owners and dates. Report generation failures or unresolved defects instead of presenting the image as finished.
