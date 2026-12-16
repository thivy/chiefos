function GetStartedSection() {
  return (
    <>
      <h1 id="install-heading">Get started with ChiefOS</h1>
      <p>
        You’ll need Microsoft Copilot Cowork with the App skill enabled through the Frontier
        program. If it’s missing, check with your Microsoft 365 administrator.
      </p>
      <h2 id="get-started">Install the plugin</h2>
      <ol>
        <li>
          <a href="https://github.com/thivy/chiefos/releases/latest/download/chief-os-latest.zip">
            Download the latest ChiefOS package
          </a>
          . Keep the ZIP file as it is.
        </li>
        <li>
          In Cowork, select <strong>+</strong>, then <strong>Customize</strong> and open{" "}
          <strong>Plugins</strong>.
        </li>
        <li>
          Select <strong>Upload plugin</strong> and choose the ZIP file.
        </li>
      </ol>
      <p>
        If you can’t find the upload option, see{" "}
        <a href="https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-plugins#upload-your-own-plugin-package">
          Microsoft’s upload guide
        </a>
        .
      </p>
      <h2 id="first-run">Run your first brief</h2>
      <p>
        In a new conversation, enter{" "}
        <a href="?topic=chief-os-brief">
          <code>/chief-os-brief</code>
        </a>
        . Stay for the <a href="?topic=control">permission requests</a>. ChiefOS creates a folder
        called <code>chiefos</code> in OneDrive.
      </p>
      <p>
        Open the briefing app and connect OneDrive. Select <strong>Mark as done</strong> when you
        finish a task. You can <a href="?topic=app">try it with sample data</a> first.
      </p>
      <h2 id="schedule">Choose your daily times</h2>
      <p>
        For automatic briefings, enter{" "}
        <a href="?topic=chief-os-schedule">
          <code>/chief-os-schedule</code>
        </a>{" "}
        in the same conversation. Keep 7 am and 4 pm or choose your own times.
      </p>
      <h2 id="more">Try another skill</h2>
      <p>
        Ask for <a href="?topic=chief-os-visual-minutes">illustrated meeting minutes</a> or turn
        your notes into <a href="?topic=chief-os-powerpoint">PowerPoint slides</a>.
      </p>
    </>
  );
}

export { GetStartedSection };
