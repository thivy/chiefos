import { useState } from "react";
import "./skill-guide.css";
import { Button } from "./components/button";
import { Text } from "./components/text";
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
      "This skill writes a description you can give to an image generator. It does not draw the picture. Replace the subject and style below, or browse the style instructions further down.",
    example:
      "Write an Everyday Doodle prompt showing a person using a pencil as a bridge between two books.",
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

  const controls = (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="button" onClick={copy}>
        {html ? "Copy skill" : "Copy prompt"}
      </Button>
      <span role="status" className="text-sm">
        {status}
      </span>
    </div>
  );

  return (
    <div className="space-y-4 rounded-lg border border-foreground/10 bg-white p-5">
      {html && controls}
      {html ? (
        <div className="skill-markdown" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className="wrap-anywhere whitespace-pre-wrap select-all">{text}</p>
      )}
      {!html && controls}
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

  return (
    <article className="max-w-2xl space-y-6">
      <a href="?topic=skills" className="text-sm underline underline-offset-4">
        &larr; All skills
      </a>
      <Text variant="display-lg">{title}</Text>
      <Text variant="lead">{description}</Text>
      <Text as="h2" variant="display-sm">
        Copy and paste into Cowork
      </Text>
      <CopyBlock text={`${command} ${example}`} />
      <section id="instructions" className="border-t border-foreground/15 pt-5">
        <Text as="h2" variant="display-sm">
          Full skill instructions and references
        </Text>
        <p className="my-4 text-sm">
          These are the instructions ChiefOS uses behind the scenes. For everyday use, copy the
          short prompt above.
        </p>
        {files.length > 1 && (
          <nav
            aria-label="Skill instructions and references"
            className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {files.map(({ name, title }) => (
              <a
                key={name}
                href={`?topic=${topic}${name === "SKILL.md" ? "" : `&reference=${name}`}#skill-content`}
                aria-current={name === file.name ? "page" : undefined}
                className="flex min-h-14 flex-col justify-center rounded-lg border border-foreground/15 bg-white p-3 text-sm leading-5 font-medium wrap-anywhere transition-colors hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:border-foreground/40 aria-[current=page]:bg-card-sage aria-[current=page]:font-semibold"
              >
                {title}
              </a>
            ))}
          </nav>
        )}
        <div id="skill-content" className="scroll-mt-4">
          {files.length > 1 && (
            <a
              href="#instructions"
              className="mb-3 inline-block text-sm underline underline-offset-4"
            >
              &uarr; All instructions and references
            </a>
          )}
          <CopyBlock key={file.name} text={file.source} html={file.html} />
        </div>
      </section>
    </article>
  );
}

export { SkillGuide, type SkillFile };
