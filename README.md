# ChiefOS

[Download the latest ChiefOS extension package](../../releases/latest/download/chief-os-latest.zip)

**A digital chief of staff for Microsoft 365. It reads your inbox, calendar, Teams
messages, and recent meeting recaps twice a day, tells you what actually matters, and
keeps your task list current so nothing important quietly slips.**

Most people start the day by scrolling. They open Outlook, skim thirty messages, glance
at the calendar, check Teams, reconstruct what recent meetings decided, and hope nothing
urgent is buried. It takes twenty minutes and still misses things.

This extension does that pass for you. At 7am it hands you a short briefing: what needs a
decision today, where your calendar conflicts, who is waiting on you, and what you should
do about each one. At 4pm it tells you what moved, what is still open, and what to
prepare for tomorrow.

---

## What you get

Twice a day, five things arrive together.

| Output               | What it is                                                                        |
| -------------------- | --------------------------------------------------------------------------------- |
| **The briefing app** | An app named `chiefos` that shows your day, ranked by what needs you most         |
| **Your task list**   | A running list of actions, carried forward until they are genuinely done          |
| **Draft replies**    | Outlook drafts prepared for the emails that need a response, saved but never sent |
| **A briefing image** | An illustrated poster of your day, one hand-drawn vignette and note per task      |
| **A summary email**  | The same briefing sent to you, so it is in your inbox wherever you are            |

### Morning Brief

Runs before noon. Answers: what needs a decision today, which meetings need preparation,
where the calendar clashes, what recent meetings committed you to, and who is waiting on
a reply.

### Afternoon Recap

Runs from noon onward. Answers: what got resolved, what is still open, what is now
overdue, what today's meetings changed, and what to prepare for tomorrow. It only surfaces
what changed, so it does not repeat the morning back at you.

---

## The eight skills

You can ask for any skill directly. Brief, Schedule, Visual Minutes and PowerPoint also use `chief-os-voice` for writing.

| Skill                         | You would say                                    | What it does                                                                                                                                                                                     |
| ----------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **chief-os-brief**            | "Give me my morning brief"                       | The whole daily routine, from reading your inbox to sending the summary email                                                                                                                    |
| **chief-os-schedule**         | "Set up my daily runs"                           | Sets the two daily times. Run once, then forget about it                                                                                                                                         |
| **chief-os-visual-minutes**   | "Sketch out this meeting for me"                 | Turns one meeting into a single illustrated page: the key moments along its timeline, and the follow-up actions that came out of it                                                              |
| **chief-os-image-prompt**     | "Use chief-os-image-prompt for a Doodle balloon"  | Composes a prompt in one of [18 illustration styles](extension/skills/chief-os-image-prompt/SKILL.md#style). Choose a style by name, such as Doodle (default), Anime or Blueprint. It never generates images |
| **chief-os-illustrated-page** | "Show a balloon ride in four scenes on one page" | Combines illustrations, headings and captions into [one page prompt](extension/skills/chief-os-illustrated-page/SKILL.md). It never generates images                                             |
| **chief-os-powerpoint**       | "Build a deck from these notes"                  | Plans the story, picks a layout for each slide, adds consistent motion and illustrations, checks every slide by eye, and delivers an editable PowerPoint file                                    |
| **chief-os-motion**           | "Add consistent animation to this page"          | Uses short web transitions and [automatic PowerPoint builds](extension/skills/chief-os-motion/references/powerpoint.md) with Ascend and Fade. Both remain readable without motion                  |
| **chief-os-voice**            | "Rewrite this update with the decision first"    | Applies the [writing conventions](extension/skills/chief-os-voice/SKILL.md#conventions) to messages, summaries and presentations                                                                   |

For one illustration, use `chief-os-image-prompt`. For a sequence, task list or recap,
use `chief-os-illustrated-page`. Give each item a title and a caption of at least
four words, excluding the title. Send the single prompt it returns to an image
generator. The result is one image with the drawings, titles and captions on a
continuous background. Briefings and visual minutes use both skills: one prompt per
item, then one page prompt for the image generator.

You can also ask for one part on its own, such as "triage my email" or "what is on my
calendar", without running the full routine.

### Image prompt shortcuts

In Cowork, describe the subject in plain language or put options before it.
These two requests select Blueprint and return the same 3:2 landscape setting:

```text
/chief-os-image-prompt --bl 9:6 A vintage camera
/chief-os-image-prompt --bl --r 9:6 A vintage camera
```

Choose one style by its full name or a unique prefix of at least two letters.
For example, `--co` lists Cobalt (`--cob`), Codex (`--cod`) and Collage (`--col`)
instead of guessing. Without a style, [Doodle](extension/skills/chief-os-image-prompt/references/doodle.md)
pairs a photorealistic everyday object with a hand-drawn character.

[Splash](extension/skills/chief-os-image-prompt/references/splash.md) (`--sp`) uses
black comic ink and iridescent marker washes. It adds only the title or labels
you supply. In the [Splash gallery](https://thivy.github.io/chiefos/docs.html?topic=chief-os-image-prompt&reference=splash.md#style-example),
follow Pip's search for rain and copy each scene's prompt. The third and fifth
scenes tell the story without words.

```text
/chief-os-image-prompt --sp Draw a fox catching rain from a balloon with a butterfly net. Title the burst "CATCH THE RAIN". Label the net "MIST NET" and the falling droplet "FIRST DROP".
```

Use `--ratio` or `--r` for width:height, or put the ratio directly after the
style flag. Use `--no-text` to omit lettering.
For a 16:9 slide with an opaque sage background and no text, reserve space for
editable content on the left:

```text
/chief-os-image-prompt --bl --slide --space left:55% A vintage camera
```

`--space` accepts left, right, top or bottom and 1–99%. A conflicting ratio
such as `--slide --r 9:16` stops the request. Dictionary requires
captions, so it conflicts with `--no-text` and `--slide`. Use
`/chief-os-image-prompt --help` for all [style shortcuts and options](extension/skills/chief-os-image-prompt/SKILL.md#shorthand).

### PowerPoint and motion

The [slide layouts](extension/skills/chief-os-powerpoint/references/layouts.md) pair
serif headlines and italic emphasis with a pale sage canvas. Use open columns for
phases, rounded white cards for comparisons, and a blue next-step bar for decisions.
[Corner sizes](extension/skills/chief-os-powerpoint/references/design-system.md#rounded-corners)
depend on the shape: 0.12 in for short rows, 0.18 in for standard cards, 0.25 in for
decision cards and fully rounded ends for pills. These are editable PowerPoint
shapes, not part of the background image.

Decks without images skip the [image rules](extension/skills/chief-os-powerpoint/references/images.md).
For supplied or generated images, ChiefOS reserves room for editable content before
placing the artwork. Only generated illustrations need Image Prompt.

Motion reads the rules for the requested output only. [PowerPoint](extension/skills/chief-os-motion/references/powerpoint.md)
uses a Fade transition and automatic entrances. The [web reference](extension/skills/chief-os-motion/references/web.md#web-tokens)
holds the app timings, CSS and reduced-motion settings.

---

## How a run works

```mermaid
flowchart TD
  A["Read email, calendar, Teams,<br/>and recent meeting recaps"] --> B["Score every item on<br/>urgency, impact, and who owes what"]
    B --> C["Write the summary<br/>and rank what matters"]
    C --> D["Update your task list,<br/>carrying forward what is unfinished"]
    D --> E["Prepare Outlook drafts<br/>for the replies you owe"]
    E --> F["Illustrate each task<br/>as the briefing image"]
    F --> G["Build the chiefos app<br/>with the image"]
    G --> H["Check everything<br/>actually got produced"]
    H --> I["Send the summary<br/>to your inbox"]
```

The scoring in step two is the part that makes the output useful rather than just a list.
Every email, upcoming event, Teams thread, and completed-meeting outcome is scored on the
same five factors:

| Factor          | Weight | What it measures                              |
| --------------- | -----: | --------------------------------------------- |
| **Impact**      |     30 | What it costs the business if this is missed  |
| **Action**      |     25 | What you personally owe, right now            |
| **Urgency**     |     20 | What actually happens if it waits             |
| **Risk**        |     15 | The exposure or dependency sitting behind it  |
| **Stakeholder** |     10 | How closely the person is tied to the outcome |

One set of factors, one set of weights, every source. An email and a Teams message
describing the same situation land on the same score, which was not true when each source
carried its own scale.

Only evidence counts. A message is not important because the sender has a senior job
title or because the subject line says "URGENT". Scores decide the order only, and never
appear in anything you read.

---

## Visual minutes

`chief-os-visual-minutes` [captures one completed meeting](extension/skills/chief-os-visual-minutes/SKILL.md#meeting-capture)
and reports the results in chat before it [creates one illustrated page](extension/skills/chief-os-visual-minutes/references/output-image.md).

- **Meeting recap:** key moments in chronological order, with time markers or numbered
  parts when timing is unavailable. Unresolved decisions stay open.
- **Next steps:** agreed actions in agreement order, with recorded owners and due dates.
  Missing owners and dates are marked explicitly.

Six to eight moments and two to four actions are targets, not limits. Empty sections
are omitted. If nothing qualifies or the full page would be illegible, the skill
explains why in chat instead of producing an image.

---

## What it will never do

These are hard rules, not preferences. They hold on every run.

- **It never sends email on your behalf.** The only message it sends is the summary to
  you. Replies to other people are prepared as drafts and left in your Drafts folder for
  you to review, edit, and send.
- **Every draft is clearly marked.** Each one carries a bold, uppercase AI-generated
  notice at the top so it can never be mistaken for something you wrote.
- **It never invents anything.** If it cannot verify a recipient, a date, a commitment, a
  link, or your email signature, it skips the item and tells you, rather than guessing.
- **It never guesses your signature.** It reproduces your real one or leaves it out and
  flags it.
- **It never stores secrets.** Passwords, keys, tokens, and sensitive personal details are
  kept out of its memory file.
- **It never claims work it did not do.** Every step is verified before it is reported as
  complete.

---

## Your data

Your information stays inside your own Microsoft 365 environment. Nothing is copied out,
sold, used for advertising or profiling, or used to train models.

Four files are kept for you, and you can read, edit, or delete any of them at any time.
Your task list and memory live in a `chiefos` folder at the top level of your OneDrive,
so every run, every skill, and the `chiefos` app share them, whatever the conversation.
The two images are saved to Cowork's output folder.

| File                 | What it holds                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `todo.md`            | Your running task list                                                                                                |
| `memory.md`          | Durable context that improves the triage over time, such as who your key contacts are and how you like to communicate |
| `artifact-image.png` | The illustrated version of the current task list                                                                      |
| `visual-minutes.png` | The illustrated minutes of the last meeting you asked to summarise                                                    |

Each file is replaced in place on every run, so they never sprawl into dozens of dated
copies. Every run checks that `todo.md` and `memory.md` exist in that folder and creates
whichever is missing. Ticking off tasks does the same for `todo.md`. When a file is
missing but an earlier version kept one in a Cowork output folder, or in
`Documents/Copilot/Created/chiefos`, the run starts from the newest copy, so nothing is
lost. The run never changes those older files, so you can delete them later.

The briefing itself is the `chiefos` app, which `/app` keeps in its own workspace and
updates in place on every run. Beside the overview, a card shows this run's briefing
image: select it to see the image full screen, then drag or swipe to move around it.
Each email, event, chat, and recap gets one card. A card that holds a task is coloured
and has a **Mark as done** button, which changes to **Done** once you select it. Select
**Done** to mark the task not done again. A card for your information only is white.
Tasks with no message in the current briefing appear under Other Tasks. Select a card's
subject to open its source. The app saves each change straight to `todo.md` in your
`chiefos` folder. A task you mark not done stays open until you mark it done again, even
if a later run sees it as resolved.

---

## Getting started

1. **Install the extension** in Microsoft 365 Copilot, and make sure the built-in `/app`
   skill is enabled. It builds your briefing app.
2. **Say "set up my daily runs".** One question sets both times: 7am and 4pm by default,
   or pick a morning from 7am, 8am, or 9am and an afternoon from 3pm, 4pm, or 5pm. Your
   local time zone is used. It then does each action that a run needs approval for once,
   while you are there: it saves your task list and memory to OneDrive, sends you one
   email, and creates two drafts to you. Choose to always allow each one, so that later
   runs in this conversation never wait for you. Then delete the email and the two drafts
   named `ChiefOS permission check`. To do this again, say "ask for ChiefOS permissions".
3. **Run your first brief by hand.** In the same conversation, ask for your morning brief.
   It creates your task list and memory in the `chiefos` folder in your OneDrive. From the
   next day, the briefing arrives at both times on its own.
4. **Connect the app.** The first time you open the `chiefos` app, it may ask to connect to
   your OneDrive. Allow it, so that marking a task done saves to your task list.

Both runs continue in the same conversation, so the afternoon recap already knows what the
morning brief said.

To change your times later, ask to set up your daily runs again. It updates the existing
schedule rather than creating a second one.

---

## How it is put together

Worth understanding if you plan to change how the assistant behaves, because it is the
reason changes are cheap and safe to make.

The daily routine is written once, as a nine-step procedure in a single file. Each step
names the documents it consults. Those documents, called references, hold the detail:
how to score an email, how to extract verified meeting outcomes, how to word a draft, and
what the summary email should look like. They are read only at the step that needs them.

The practical effect: to change how any source is prioritised, you edit one reference file.
The routine itself does not change, and no other step is affected.

```
chief-os-brief/
  SKILL.md      the nine-step routine, and the safety rules that hold on every run
  references/   10 documents, grouped by what they govern
```

The safety rules live in `SKILL.md` rather than a reference, because references are only
read at the step that needs them and these have to hold whether or not one was opened.

| Group     | Documents                                                                               | Governs                                                        |
| --------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `triage`  | `triage`                                                                                | How all four sources are read, scored, ranked, and categorised |
| `output-` | `output-briefing`, `output-html-design`, `output-image`, `output-todo`, `output-memory` | The briefing app and output files, and how they look           |
| `email-`  | `email-draft`, `email-html-design`                                                      | Preparing drafts, and the look of the one email that gets sent |
| Visuals   | `palette`, `card`                                                                       | Colours and card rules for the app and summary email          |

The order they are consulted during a run:

| Step | Reference consulted                                                                     | What it decides                                           |
| ---- | --------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 0    | `output-memory`, `output-todo`                                                          | Checks permissions and prepares the working files         |
| 1    | `chief-os-voice`, `triage`                                                              | What matters today, in what order, and how to word it     |
| 2    | none                                                                                    | Writes the executive summary                              |
| 3    | `output-todo`                                                                           | Updates your task list                                    |
| 4    | `email-draft`                                                                           | Prepares Outlook drafts                                   |
| 5    | `output-briefing`, `output-image`, `chief-os-image-prompt`, `chief-os-illustrated-page` | Builds the briefing data and the image                    |
| 6    | `output-html-design`, `palette`, `card`, `chief-os-motion`                              | Builds the `chiefos` app with `/app`, image included      |
| 7    | `output-memory`                                                                         | Verifies everything, and saves anything worth remembering |
| 8    | `email-html-design`, `palette`, `card`                                                  | Sends the summary to you                                  |

Daily Brief owns the [palette](extension/skills/chief-os-brief/references/palette.md)
and [card surfaces](extension/skills/chief-os-brief/references/card.md#surface) shared by its app
and summary email. The [app layout](extension/skills/chief-os-brief/references/output-html-design.md#card-anatomy)
includes corner marks and task toggles. The [Outlook layout](extension/skills/chief-os-brief/references/email-html-design.md#content)
uses static tables without those controls or marks.
PowerPoint follows its own [design system](extension/skills/chief-os-powerpoint/references/design-system.md).

---

## For developers

Requires [Bun](https://bun.sh) 1.5.0 or newer. From either app directory, run
`bun lint` to lint, `bun fmt` to format, or `bun fmt --check` to check formatting
without writing files.

Build and package the extension:

```bash
cd apps/extension-package
bun install
bun index.ts
```

This bumps the version in `extension/manifest.json` and writes `chief-os-<version>.zip`
ready to upload. The extension is skills only, so packaging is just a version bump and a
zip.

Every push to `main` that changes a file under `extension/` automatically publishes a
GitHub Release. The `Release extension` workflow derives a unique patch version from the
manifest version and workflow run number, builds `chief-os-<version>.zip`, creates the
matching release tag, and attaches the ZIP. No manual tag is required.

| Path                      | Contents                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| `extension/`              | The shipped extension: `manifest.json`, icons, and the skills                            |
| `apps/extension-package/` | Build script that packages `extension/` into `chief-os-<version>.zip`                    |
| `apps/home-page/`         | The GitHub Pages home page and [ChiefOS Docs](https://thivy.github.io/chiefos/docs.html) |

Skills are registered in the `agentSkills` array of
[extension/manifest.json](extension/manifest.json). Every folder listed there needs a
`SKILL.md` with `name` and `description` frontmatter.

- **Changing behaviour:** edit the relevant file under `references/`. Nothing else needs
  to change.
- **Adding a step:** add it to `SKILL.md` and name the reference it reads. Steps name their
  own references inline, so there is no separate index to keep in sync.
- **Adding a skill:** create the folder with a `SKILL.md`, then register it in the
  manifest. A skill only earns its own folder if a user would ask for it directly, or if
  several skills share it.
- **Adding a rule that applies everywhere:** a safety rule goes in the Invariants list in
  `SKILL.md`; a shared writing rule goes in `chief-os-voice`. Either way it is
  written once, so a rule stated twice is a bug.

The `chiefos` app is built with `/app` from
[output-html-design.md](extension/skills/chief-os-brief/references/output-html-design.md)
and the summary email from
[email-html-design.md](extension/skills/chief-os-brief/references/email-html-design.md).
Keep the browser and email layout rules separate. The shape of
the data they render is defined as TypeScript interfaces in
[output-briefing.md](extension/skills/chief-os-brief/references/output-briefing.md).

The [Voice skill](extension/skills/chief-os-voice/SKILL.md) contains all shared writing rules:
ASD-STE100 Simplified Technical English (Issue 9), no em dashes, concise and action-oriented.
