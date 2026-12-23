---
name: chief-os-brief
description: "Daily assistant briefing and Microsoft 365 triage: morning brief, afternoon/end-of-day recap, tomorrow prep, or triage of email, calendar, Teams chats and recent meetings."
---

# ChiefOS Brief

Use the requested mode; default by local time:

- Before noon: **Morning Brief** — priorities, preparation, time-sensitive follow-up.
- After noon: **Afternoon Recap** — changes since morning, open decisions, overdue replies, tomorrow's prep.

Run only relevant steps for narrower requests (single-source triage, to-do update). Draft or send email only when asked.

## Working files

OneDrive root folder `chiefos`:

- `todo.md`: live task list ([output-todo.md](references/output-todo.md)).
- `memory.md`: durable context for triage ([output-memory.md](references/output-memory.md)).

Create missing files from templates, seeding from the newest non-empty copy in the output folder or `Documents/Copilot/Created/chiefos` if available. Leave originals untouched. Immediately before replacement, re-read live files and preserve user/app edits. No backups or timestamped copies. Save `artifact-image.png` in the output folder.

## Pipeline

Run unattended in order. Stop on tool/file errors unless specified otherwise.

0. **Permissions:** once per conversation, before anything else (even source reads). In one message tell the user to choose always allow for each action. To trigger Cowork approvals, attempt each once in order, awaiting each result:
   1. Republish existing `chiefos` unchanged.
   2. Ensure the OneDrive ChiefOS folder exists; create if missing.
   3. Upload `todo.md` and `memory.md` unchanged there (create missing files per Working files).
   4. Send one self-only email: subject `ChiefOS permission check`, regular attachment `memory.md`, body `ChiefOS uses this email to get your approvals. You can delete it.`

   Report each `Allowed` or `Failed`. On failure or non-permanent approval, warn that later runs will wait there; continue.

1. **Triage** email, calendar, Teams chats and completed meetings: [triage.md](references/triage.md).
2. **Executive summary:** 2–4 sentences, under 100 words. Lead with the top decision, risk or deadline, naming people and times. No source counts or "Here is…".
3. **Tasks:** reconcile `todo.md`: [output-todo.md](references/output-todo.md).
4. **Email drafts** (only if requested): [email-draft.md](references/email-draft.md).
5. **Briefing JSON** ([output-briefing.md](references/output-briefing.md)) and **image** ([output-image.md](references/output-image.md)); use `chief-os-illustrated-page` for page composition. If the image fails, continue without it and don't send the email.
6. **App:** use `/app` to list/open `chiefos`; stop if `/app` unavailable. Create only if absent; never duplicate. Update code in place with current data and image; publish per [output-html-design.md](references/output-html-design.md).
7. **Memory:** update `memory.md` only for new durable context.
8. **Email:** send one [summary](references/email-html-design.md) to self only, subject `<Morning Brief|Afternoon Recap> | <local date>`, regular attachment `artifact-image.png`. Never retry an unknown send result.

## Rules

- Omit rather than invent people, links, dates, commitments, owners or attachments. Flag conflicting evidence. Title, domain or tone alone never establish importance.
- Report only tool-confirmed outcomes. No scoring details in artifacts, secrets or sensitive personal data in working files, or sends beyond steps 0 and 8. Never send drafts.
- Use `chief-os-voice` for briefing text, drafts and reports. Use the local [palette](references/palette.md) and [card rules](references/card.md) for the app and email.
- `chief-os-image-prompt` supplies one prompt per task. `chief-os-illustrated-page` assembles the page. `chief-os-motion` supplies app motion.
- First ChiefOS run: title the conversation `🌻 ChiefOS` if possible.

## Run report

End with three short headings: **For you to do** (user actions), **Not included** (omitted/unverified and why), **Done** (outcomes and app link). If empty, write `There are no items.` under that heading.
