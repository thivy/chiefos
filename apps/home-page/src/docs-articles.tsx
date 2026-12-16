import hero from "./assets/hero-small.avif";
import { AppPreview } from "./features/landing/app-section";
import { BriefingImage } from "./features/landing/briefing-image";
import { AFTERNOON_ANSWERS, MORNING_ANSWERS } from "./features/landing/rhythm-section";
import { FACTORS, LABEL_GROUPS } from "./features/landing/scoring-section";

function Introduction() {
  return (
    <>
      <h1>How ChiefOS works</h1>
      <p>
        ChiefOS brings your email, calendar, Teams chats and meeting notes into one briefing in
        Microsoft Copilot Cowork. It shows you who needs an answer, what changed and what can wait.
      </p>
      <img src={hero} width={768} height={296} alt="" className="docs-figure" />

      <h2 id="first-brief">Your first briefing</h2>
      <p>
        After you <a href="?topic=get-started">set up ChiefOS</a>, open Cowork and type{" "}
        <a href="?topic=chief-os-brief">
          <code>/chief-os-brief</code>
        </a>
        . You can do this once or
        <a href="?topic=chief-os-schedule"> set a daily schedule</a>.
      </p>
      <p>Imagine this email arrives on Monday morning:</p>
      <blockquote>
        “Can you approve the budget before our 3 pm meeting? I need it to finish the slides.”
        <cite>Priya, Finance</cite>
      </blockquote>
      <p>
        Your brief puts Priya’s request ahead of a newer newsletter. Someone needs your decision
        today, and the slides depend on it. That’s <a href="?topic=scoring">how priorities work</a>.
      </p>
      <h2 id="what-next">What you do next</h2>
      <ol>
        <li>
          <strong>Check the request.</strong> Open the original email from the briefing card.
        </li>
        <li>
          <strong>Reply on your terms.</strong> Ask for a draft, edit it in Outlook and send it
          yourself.
        </li>
        <li>
          <strong>Mark it done.</strong> This updates your list. It doesn’t approve the budget or
          send a message.
        </li>
      </ol>
      <p>
        <a href="?topic=app">Try the sample briefing without connecting your account &rarr;</a>
      </p>
      <h2 id="more-skills">Beyond your inbox</h2>
      <p>
        A skill is a job you can ask ChiefOS to do. Turn a conversation into{" "}
        <a href="?topic=chief-os-visual-minutes">illustrated meeting notes</a>, build an{" "}
        <a href="?topic=chief-os-powerpoint">editable presentation</a> or compare{" "}
        <a href="?topic=chief-os-image-prompt#instructions">illustration styles</a>.
      </p>
    </>
  );
}

function Rhythm() {
  return (
    <>
      <h1>Morning and afternoon</h1>
      <p>
        Ask for a brief whenever you need it. With a <a href="?topic=chief-os-schedule">schedule</a>
        , the same conversation can do this twice a day. The times below are defaults in your local
        time zone.
      </p>
      <h2 id="morning">7 am · Morning brief</h2>
      <ul>
        {MORNING_ANSWERS.map((answer) => (
          <li key={answer}>{answer}</li>
        ))}
      </ul>
      <h2 id="afternoon">4 pm · Afternoon recap</h2>
      <ul>
        {AFTERNOON_ANSWERS.map((answer) => (
          <li key={answer}>{answer}</li>
        ))}
      </ul>
      <h2 id="open-work">Unfinished work</h2>
      <p>
        An open task stays in your OneDrive list even if nobody sends another message. In the
        <a href="?topic=app"> briefing app</a>, look under <strong>Other Tasks</strong> for work
        without a new update.
      </p>
    </>
  );
}

function Sample() {
  return (
    <>
      <h1>Try a sample briefing</h1>
      <p>
        These are example messages. You can try the controls without changing anything in your
        account.
      </p>
      <h2 id="task-cards">Read your cards</h2>
      <p>
        Coloured cards need action. White cards are for information. Open the illustration to zoom
        in, or select <strong>Mark as done</strong> on a task below.
      </p>
      <div className="docs-demo">
        <AppPreview />
      </div>
      <h2 id="save">Save or undo a change</h2>
      <p>
        In your real briefing, this saves to <code>chiefos/todo.md</code> in OneDrive. Select{" "}
        <strong>Done</strong> again to reopen the task.
      </p>
    </>
  );
}

function Priorities() {
  return (
    <>
      <h1>How priorities are chosen</h1>
      <p>
        A deadline with a real consequence matters more than an email marked “urgent”. ChiefOS
        compares the latest information across email, calendar, chat and meetings.
      </p>
      <h2 id="factors">What counts most</h2>
      <p>These five factors determine the order. You won’t see scores in your briefing.</p>
      <table>
        <thead>
          <tr>
            <th>Factor</th>
            <th>What it means</th>
            <th>Weight</th>
          </tr>
        </thead>
        <tbody>
          {FACTORS.map(({ name, description, weight }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{description}</td>
              <td>{weight}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 id="labels">Labels on your cards</h2>
      <ul>
        {LABEL_GROUPS.map(({ source, labels }) => (
          <li key={source}>
            <strong>{source}:</strong> {labels.join(", ")}
          </li>
        ))}
      </ul>
      <p>
        If meetings overlap, ChiefOS shows both events, when they clash and a suggested next step.
      </p>
    </>
  );
}

function Visuals() {
  return (
    <>
      <h1>Illustrated task list</h1>
      <p>
        Each drawing represents a task. Look for the image beside your overview or as an attachment
        to your summary email.
      </p>
      <div className="docs-figure">
        <BriefingImage />
      </div>
      <h2 id="tasks">Where to update tasks</h2>
      <p>
        The picture is a snapshot. Use the <a href="?topic=app">briefing app</a> to mark a task
        done. For a timeline of just one meeting, use{" "}
        <a href="?topic=chief-os-visual-minutes">meeting minutes</a>.
      </p>
    </>
  );
}

function Privacy() {
  return (
    <>
      <h1>Privacy and permissions</h1>
      <p>
        ChiefOS works with your Microsoft 365 account. Review the access Cowork requests before you
        approve it.
      </p>
      <h2 id="onedrive">What’s in OneDrive</h2>
      <p>
        Open the <code>chiefos</code> folder to inspect or edit two files:
      </p>
      <ul>
        <li>
          <code>todo.md</code> keeps your tasks and their status.
        </li>
        <li>
          <code>memory.md</code> keeps preferences and context such as key contacts. Don’t put
          passwords or sensitive personal details here.
        </li>
      </ul>
      <h2 id="outlook">What gets sent</h2>
      <p>
        Summary emails go to you. Permission checks also send you a test email with{" "}
        <code>memory.md</code> attached. Schedule setup can create two test drafts. You can delete
        these items titled “ChiefOS permission check”.
      </p>
      <p>
        Replies stay in Outlook Drafts with an AI notice. Check the original message, wording and
        recipients before sending a reply yourself.
      </p>
      <h2 id="approvals">If a briefing pauses</h2>
      <p>
        Return to the conversation that owns the schedule. Approvals apply to that conversation, and
        a one-time approval can mean a later run waits for you.
      </p>
    </>
  );
}

export { Introduction, Priorities, Privacy, Rhythm, Sample, Visuals };
