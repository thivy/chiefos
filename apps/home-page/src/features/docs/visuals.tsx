import { BriefingImage } from "../landing/briefing-image";

export default function Visuals() {
  return (
    <>
      <h1>Illustrated task list</h1>
      <p>
        Each drawing represents a task. Look for the image beside your overview or as an attachment
        to your summary email.
      </p>
      <div className="docs-figure w-full overflow-hidden rounded-[0.875rem] border border-foreground/10">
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
