---
name: chief-os-schedule
description: "Create or update ChiefOS morning and afternoon runs, or request permissions for unattended runs."
---

# ChiefOS Schedule

Use `chief-os-design`: Voice for questions and reports. For permissions alone, go directly to step 4.

## 1. Choose the Run Times

Use both supplied times or `default` (7:00 AM and 4:00 PM). Otherwise ask once for both, offering the default first, then morning alternatives 8:00 or 9:00 AM and afternoon alternatives 3:00 or 5:00 PM.

## 2. Create or Update the Schedule

Use one recurring agent schedule, never a calendar event, reminder or shell task. Update by name to avoid duplicates.

- Name: `Chief of Staff - Daily Assistant`
- Daily: both times in the user's local time zone.
- Mode: `Same conversation` unless explicitly asked for `New conversation`. Title if supported: `🌻 ChiefOS`.
- Prompt: `Apply the chief-os-brief skill and complete its workflow for the current local time.`

If one schedule cannot support both times and the mode, leave existing settings unchanged. Give manual setup details, not a success report.

## 3. Confirm the Result

Verify exactly one schedule with both times, zone and mode. Report creation or update with those settings.

## 4. Request Permissions Up Front

Run with the user present on creation or explicit permission requests, not time-only updates. Approvals last only in the owning conversation. For `New conversation`, skip and warn that each run will ask again.

In the owning conversation, explain once that Cowork will prompt for each action below. The user must choose always allow to prevent unattended runs from pausing.

Perform each action once in order, awaiting each result. Never retry failed or unknown results, address anyone except the signed-in user, send drafts or delete anything.

1. **OneDrive: Upload file content.** Create the ChiefOS folder if missing. Read and re-upload `todo.md` and `memory.md` unchanged. Initialise missing or empty files per `chief-os-brief`: Working files.
2. **Outlook: Send email with attachments.** From the signed-in user to their primary mailbox, send `ChiefOS permission check` with `memory.md` as a regular attachment. Body: `ChiefOS uses this email to get your approvals. You can delete it.`
3. **Outlook: Create reply draft.** Reply to that email, self only.
4. **Outlook: Update draft.** Prepend `AI-GENERATED DRAFT. CHIEFOS USES THIS DRAFT TO GET YOUR APPROVALS. YOU CAN DELETE IT.`
5. **Outlook: Create draft message.** New self-only draft, subject `ChiefOS permission check`, body the line above.

Report each action as `Allowed` or `Failed` with reason. Ask the user to delete the `ChiefOS permission check` email and both drafts. For any action not always allowed, explain that runs will pause there and permissions can be requested again.
