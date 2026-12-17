import hero from "../../assets/hero-small.avif";

export default function Introduction() {
  return (
    <>
      <h1>How ChiefOS works</h1>
      <p>
        ChiefOS brings your email, calendar, Teams chats and meeting notes into one briefing in
        Microsoft Copilot Cowork. It shows you who needs an answer, what changed and what can wait.
      </p>
      <img
        src={hero}
        width={768}
        height={296}
        alt=""
        className="docs-figure w-full overflow-hidden rounded-[0.875rem] border border-foreground/10"
      />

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
