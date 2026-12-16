import { useState } from "react";
import { CircleCheckIcon } from "./components/icons";
import type { SkillId } from "./features/landing/skills-flow/reducer";
import { SKILLS } from "./features/landing/skills-flow/skills";

const guides: Record<SkillId, { title: string; description: string; example: string }> = {
  schedule: {
    title: "Choose your briefing times",
    description:
      "Choose when ChiefOS prepares your morning brief and afternoon recap. Change the times in the example before you paste it. Stay in Cowork to review the permission requests.",
    example: "Schedule my daily briefings for 8 am and 4 pm in my local time zone.",
  },
  brief: {
    title: "Find out what needs you today",
    description:
      "Bring email, meetings and Teams messages together in one list. If you ask for replies, check Outlook Drafts. You decide what to send.",
    example:
      "Give me my morning brief. Highlight decisions due today and draft replies to urgent requests for my review.",
  },
  "visual-minutes": {
    title: "See what a meeting changed",
    description:
      "Attach a transcript or name a meeting that has ended. You get an illustrated timeline and a list of actions, with names and dates where the meeting recorded them.",
    example:
      "Turn my most recent meeting into one illustrated page. Show what we agreed, who owns each action and when it is due.",
  },
  powerpoint: {
    title: "Turn notes into slides",
    description:
      "Attach your notes or a document and tell Cowork who will see the presentation. You get an editable PowerPoint file.",
    example:
      "Turn the attached notes into a short team update. Start with progress, then cover open questions and finish with next steps.",
  },
  "image-prompt": {
    title: "Describe an illustration",
    description:
      "Choose a style and describe your subject. ChiefOS writes instructions for an image generator, not the picture itself.",
    example:
      "Write an Everyday Doodle prompt for a sailor in a walnut shell boat with a yellow paper sail.",
  },
  motion: {
    title: "Choose how things move",
    description:
      "ChiefOS uses this skill automatically for slides and web pages. It guides how information appears without making movement essential to understanding it.",
    example:
      "Suggest simple transitions for my PowerPoint slides so the main point is clear even with animations turned off.",
  },
  design: {
    title: "Keep the wording and look consistent",
    description:
      "This skill guides the language, colours and cards in ChiefOS. It usually works in the background. You can also ask for its writing rules when preparing a message.",
    example:
      "Use the ChiefOS Voice rules to suggest how to make the attached update clearer. Put the decision first.",
  },
};

interface SkillFile {
  name: string;
  title: string;
  source: string;
  html: string;
}

const thumbnails = import.meta.glob<string>("./assets/image-prompts/*.avif", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

function CopyBlock({ text, html }: { text: string; html?: string }) {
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
        <h2 id={html ? "skill-content" : "example"}>
          {html ? "Skill instructions" : "Try in Cowork"}
        </h2>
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

function SkillGuide({
  skill,
  files,
  reference,
}: {
  skill: SkillId;
  files: SkillFile[];
  reference: string | null;
}) {
  const { title, description, example } = guides[skill];
  const { command } = SKILLS[skill];
  const file = files.find(({ name }) => name === reference) ?? files[0];
  const topic = command.slice(1);
  const isGallery = skill === "image-prompt";
  const cards = files.map(({ name, title }) => ({
    name,
    title,
    thumbnail: isGallery
      ? thumbnails[`./assets/image-prompts/${name.replace(/\.md$/, ".avif")}`]
      : undefined,
  }));
  if (isGallery) cards.sort((a, b) => Number(!!a.thumbnail) - Number(!!b.thumbnail));

  return (
    <>
      <h1>{title}</h1>
      <p>{description}</p>
      <section>
        <CopyBlock text={`${command} ${example}`} />
      </section>
      {files.length > 1 && (
        <section>
          <h2 id="instructions">{isGallery ? "Style gallery" : "References"}</h2>
          {isGallery && (
            <p>
              Compare 14 sailboat styles. Illustrated Page combines several scenes in any one style.
              Select an image to read and copy its prompt.
            </p>
          )}
          <nav
            aria-label="Skill instructions and references"
            className={isGallery ? "docs-gallery" : "docs-references"}
          >
            {cards.map(({ name, title, thumbnail }) => (
              <a
                key={name}
                href={`?topic=${topic}${name === "SKILL.md" ? "" : `&reference=${name}`}#skill-content`}
                aria-current={name === file.name ? "page" : undefined}
                className={thumbnail ? "docs-thumbnail" : "docs-reference"}
              >
                {thumbnail && (
                  <img
                    src={thumbnail}
                    alt=""
                    width={416}
                    height={520}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                )}
                <span>{title}</span>
                {name === file.name && (
                  <CircleCheckIcon aria-hidden="true" className="size-4 shrink-0" />
                )}
              </a>
            ))}
          </nav>
        </section>
      )}
      <section>
        <CopyBlock key={file.name} text={file.source} html={file.html} />
        {files.length > 1 && (
          <a
            href="#instructions"
            className="mt-6 inline-block text-sm underline underline-offset-4"
          >
            &uarr; All instructions and references
          </a>
        )}
      </section>
    </>
  );
}

export { SkillGuide, type SkillFile };
