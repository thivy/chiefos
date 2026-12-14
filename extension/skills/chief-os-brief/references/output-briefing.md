# Briefing Output

Share JSON with `/app` and email in memory this run only. Never save elsewhere.

## 1. Schema

```ts
type Nullable<T> = T | null;

interface MessageItem {
  source: "email" | "chat" | "calendar" | "meeting";
  sourceLabel: string; // email/chat: Important | To Do | Waiting
  // calendar: Priority Meetings | Conflicts | Preparation | Optional
  // meeting: To Do | Waiting | Decision
  timestamp: string;
  authorName: Nullable<string>;
  authorRole: Nullable<string>;
  subject: string;
  summary: string;
  url: string;
  recommendedAction: Nullable<string>;
  taskTitle: Nullable<string>;
}

interface TodoItem {
  status: "Active" | "Completed";
  source: "email" | "chat" | "calendar" | "meeting" | "manual";
  title: string;
  summary: string;
  recommendedAction: string;
  sourceContext: Nullable<string>;
  owner: Nullable<string>;
  deadline: Nullable<string>;
  url: string;
}

interface DailyBriefing {
  date: string;
  greeting: string;
  person_name: string; // from the user's Microsoft 365 profile
  summary: string;
  emails: MessageItem[]; // source "email"
  calendar: MessageItem[]; // source "calendar"
  chats: MessageItem[]; // source "chat"
  recaps: MessageItem[]; // source "meeting"
  todo: { items: TodoItem[] };
}
```

### Rules

- Exact properties and nullability. Require non-empty absolute deep links (`url`); omit rather than invent.
- Full local `date`, e.g. `Wednesday, 23 September 2026`. `timestamp` and `deadline`: `chief-os-design` Voice.
- After finalising `todo.items`, set each message's `taskTitle` to the exact `title` of the task it created or supports (exactly one match), otherwise `null`.
- Before rendering, verify consistent names, dates, times and status; check `summary` and `recommendedAction` lengths.

## 2. Render

Keep wording and order; omit nulls. Empty section: heading and muted `There are no items.`, no card. Text only, never markup; in HTML strings escape `&`, `<`, `>` and, in attributes, `"`. Page order: greeting, name and date, Overview (`summary` beside image), Email, Calendar, Teams Chat, Meeting Recaps, Other Tasks.
