export default function Privacy() {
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
