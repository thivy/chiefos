# To-Do

Reconcile the live `todo.md` with this run's triage.

## Rules

- Retain active `- [ ]` unless resolved or merged, completed `- [x]` as history. Match source/thread **and** obligation, never title or URL alone. Unchanged messages never reopen completions; new obligations get new tasks.
- Mark `Completed` only on explicit user confirmation or source resolution evidence, never elapsed time. Trailing `Reopened.` overrides source resolution until user completion; preserve through updates/merges.
- One `Active` task per outstanding user-owned response, decision, approval, delivery, preparation, conflict or follow-up. Ignore FYI/noise. Merge duplicates using strongest label, earliest deadline, clearest owner and best link.
- [TodoItem](output-briefing.md): imperative `title` ≤8 words (`Send the Contoso renewal price to Sam`); `summary` one sentence explaining importance; `recommendedAction` next step or completion note; `sourceContext` source label only; originating `url`.
- Replace `todo.md` in place. Include only active tasks and completions confirmed this run in `todo.items`.

## Status changes

App toggle: edit only the line matching exact bold title and `Link:` URL. Unless exactly one matches, report and change nothing. Already requested status: no-op.

- **Done:** move to the end of `## Completed`, `- [ ]` → `- [x]`, `Next step:` → `Completed:`, remove a trailing `Reopened.`.
- **Not done:** move to the end of `## Active`, `- [x]` → `- [ ]`, `Completed:` → `Next step:`, append ` Reopened.`.

## Template

```markdown
# Your Tasks

## Active

- [ ] **Todo title** - Summary. Next step: recommendedAction. Source: source. Context: sourceContext. Owner: owner. Deadline: deadline. Link: url.

## Completed

- [x] **Todo title** - Summary. Completed: recommendedAction. Source: source. Context: sourceContext. Owner: owner. Deadline: deadline. Link: url.
```
