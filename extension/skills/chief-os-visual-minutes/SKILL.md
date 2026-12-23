---
name: chief-os-visual-minutes
description: "Illustrate one meeting from transcript, recap or chat: timeline, actions, owners and due dates."
---

# ChiefOS Visual Minutes

Use `chief-os-voice` for wording and local dates. Proceed without confirmation unless requested.

## Meeting Capture

### Resolve the Meeting

Use the attached, named or uniquely matched meeting. If unclear, list meetings that ended in the last 48 hours and ask once. For a series, identify the named or latest completed occurrence. Explain and stop if cancelled, unfinished, ambiguous or no recap, transcript or chat exists.

### Collect the Context

Read available recap/AI notes, transcript, meeting chat and linked thread, calendar event, shared files and related follow-ups. Never infer from invitations, agendas, tone or attendance.

Prefer direct evidence over summaries. Only explicit corrections supersede it, not recency. Leave disputes open. Preserve names, numbers, dates and commitments. Attribute only to named speakers. Use `the group` for unattributed agreement. Exclude personal, sensitive, off-record and user-excluded material.

### Build the Collections

Counts are targets. Keep all supported items, even odd counts or zero. Never pad, split, drop, reorder or shorten below minimums for layout.

- **Meeting recap** (6–8 moments): chronological decisions, agreements, risks, objections, demos, figures, status, scope/date changes and handovers. Merge related or repeated points without losing facts. Skip greetings, attendance, admin and trivia.
- **Next steps** (2–4 actions): agreed post-meeting work in agreement order, not discussion topics. Merge duplicates only, retaining owners and deadlines.

### Fields

Report each item in chat before generation:

1. Moments only: elapsed `m:ss` or `h:mm:ss` at source precision, `Minute N` for whole minutes or `Part N` without timing. Convert clock times only with verified start.
2. Heading: 2–4 words.
3. Plain label: 4–6 words describing the change or directing the action.
4. One-line summary: max 12 words. Actions include owner and due date. Substitute `No recorded owner` or `No recorded date` as applicable.

Report gaps, conflicts and merges separately. If both sections are empty, stop. Otherwise [generate one image](references/output-image.md). Report meeting, section counts, file or failure and image prompt call count.
