# Triage

Use `chief-os-voice` for wording and `memory.md` for relationships and domains. Score current threads, not individual messages.

## Approach

Per source filter noise, rank by evidenced consequence, categorise and sort across categories (highest first). Keep ranking internal; scorecard only on explicit request.

- Owed now: blocking decision or deliverable > review > acknowledgement. After user reply, if another owns next move: `Waiting` unless follow-up due.
- Timing: incident or same-day > within 72 hours > this week. Meeting start alone isn't urgency.
- Incident, security, compliance, customer-at-risk, revenue or strategic decisions outrank routine coordination.
- Weigh user stake (owner, decision-maker, affected customer, dependency), not sender title. Seniority, unread state, flags, importance marks, mentions, attendee count or recency alone never boost priority. Old unresolved obligations retain priority.

Before reporting check `todo.md`: never present completions as owed; allow distinct new obligations from that source.

## Item fields

Per [output-briefing.md](output-briefing.md):

- Local `timestamp`; `authorName` sender/organiser; `authorRole` role or team, else email; deep-link `url`.
- Original `subject` minus `RE:`/`FW:`/`[EXTERNAL]`; short topic label only if empty or uninformative.
- `summary`: 1–2 sentences under 40 words. Need/change first, then why and when; don't repeat subject.
- `recommendedAction`: one imperative sentence under 20 words or `null`.

## Sources

**Email** (sent time): last 10 days plus older pinned, flagged or important. Skip calendar notices, automation, newsletters, marketing. `Important` (reply within 5 days required AND material impact, deadline within 72 hours, or escalation/decision dependency), `To Do`, `Waiting`.

**Calendar** (event start): separate today and tomorrow. Skip declined, cancelled, holidays, focus time and tentative invites without agenda or ask. `Conflicts` (always show both events, overlap and required/optional status; recommend which to keep or delegate/reschedule), `Preparation` (unfinished materials or pre-reads), `Priority Meetings` (important today/tomorrow or non-delegable obligation), `Optional`.

**Chat** (latest relevant message): last 10 days including channel threads; retain messages awaiting user reply until answered. Skip system, bot, reaction-only and broadcast messages. Email categories.

**Meeting recap** (meeting end): ended within 48 hours. Require evidence in preference order: Teams recap/AI notes, transcript, shared notes, meeting chat; omit metadata-only meetings. Same `url` order, then event. One item per occurrence reflecting email/chat updates. Only verified decisions, commitments, user-owned actions, risks or waiting states. Assign user only if named for action or acceptance recorded. `To Do`, `Waiting`, `Decision`.

**Afternoon Recap:** drop completed or informational items unless they explain a resolved decision, a blocker, a new commitment or tomorrow's prep.
