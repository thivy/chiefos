import { useState } from "react";

export function CopyBlock({
  text,
  html,
  heading,
}: {
  text: string;
  html?: string;
  heading?: { id: string; title: string };
}) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied to clipboard");
    } catch {
      setStatus("Could not access the clipboard. Select the text and copy it manually.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {heading ? (
          <h3 id={heading.id}>{heading.title}</h3>
        ) : (
          <h2 id={html ? "skill-content" : "example"}>
            {html ? "Skill instructions" : "Try in Cowork"}
          </h2>
        )}
        <button type="button" className="docs-copy" onClick={copy}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="size-4"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="12" height="13" rx="2" />
            <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1" />
          </svg>
          {html ? "Copy skill" : "Copy prompt"}
        </button>
      </div>
      <p role="status" className="text-sm text-[var(--docs-muted)]">
        {status}
      </p>
      {html ? (
        <div className="skill-markdown" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className="docs-example">{text}</p>
      )}
    </div>
  );
}
