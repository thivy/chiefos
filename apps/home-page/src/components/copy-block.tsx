import { useStore } from "zustand";
import { useScopedStore } from "../use-scoped-store";
import { docsButton } from "../docs-classes";

export function CopyBlock({
  text,
  skill = false,
  heading,
}: {
  text: string;
  skill?: boolean;
  heading?: { id: string; title: string };
}) {
  const clipboard = useScopedStore(() => ({ status: "" }));
  const status = useStore(clipboard, (state) => state.status);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      clipboard.setState({ status: "Copied to clipboard" });
    } catch {
      clipboard.setState({
        status: "Could not access the clipboard. Select the text and copy it manually.",
      });
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {heading ? (
          <h3 id={heading.id}>{heading.title}</h3>
        ) : (
          <h2 id={skill ? "skill-content" : "example"}>
            {skill ? "Skill instructions" : "Try in Cowork"}
          </h2>
        )}
        <button type="button" className={docsButton} onClick={copy}>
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
          {skill ? "Copy skill" : "Copy prompt"}
        </button>
      </div>
      <p role="status" className="text-sm text-foreground/70">
        {status}
      </p>
      {!skill && (
        <p className="mt-4 rounded-xl border border-foreground/10 bg-card p-5 font-mono text-sm leading-[1.7] whitespace-pre-wrap">
          {text}
        </p>
      )}
    </div>
  );
}
