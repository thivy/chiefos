import { AppPreview } from "../landing/app-preview";
import { docsDemo } from "../../docs-classes";

export default function Sample() {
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
      <div className={docsDemo}>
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
