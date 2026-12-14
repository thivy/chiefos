# Email Draft

Create or update Outlook drafts from `todo.md`. Never send, duplicate, delete or merge drafts, or edit todos.

- **Eligible:** active email-origin tasks needing reply, approval, decision, follow-up or delivery, or active tasks explicitly requiring outbound email to verifiable recipients. Exclude completed, waiting and non-email tasks. None: report and stop.
- **Verify:** open source link; confirm sender, participants, subject, asks, decisions and deadlines. Skip if already sent, resolved or recipients/content unverifiable. Consult `memory.md` preferences.
- **Match Outlook Drafts:** conversation and source message, else recipients, subject (ignore `Re:`/`Fw:`) and purpose. Multiple plausible matches: skip and report ambiguity.
- **Action:** no match → `Create`; one current → `Unchanged`; one materially changed by newer evidence (request, recipients, decision, deadline, commitment; never wording alone) → `Update` in place preserving user edits; otherwise `Skip`.
- **Compose:** verified recipients only; reply in-thread, reply-all only if everyone needed, new mail only for non-replies. Start with bold `AI-GENERATED DRAFT. EXAMINE IT BEFORE YOU SEND IT.` then blank line. Use `chief-os-design`: Voice. Answer first sentence; essential context only (~3 short paragraphs max); close with next step, owner and date if known. Append verified user signature or omit and report. Mention only included attachments.
- **Report** tool-confirmed `Created`, `Updated`, `Unchanged` or `Skipped` per task with subject and reason; flag save failures.
