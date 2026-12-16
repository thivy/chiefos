import { lazy, useLayoutEffect } from "react";
import { SiteHeader } from "./components/site-header";
import { Text } from "./components/text";
import { AppSection } from "./features/landing/app-section";
import { ControlSection } from "./features/landing/control-section";
import { FooterSection } from "./features/landing/footer-section";
import { GetStartedSection } from "./features/landing/get-started-section";
import { RhythmSection } from "./features/landing/rhythm-section";
import { ScoringSection } from "./features/landing/scoring-section";
import { VisualOutputSection } from "./features/landing/visual-output-section";
import { ENTRY_IDS, HELPER_IDS, SKILLS } from "./features/landing/skills-flow/skills";
import { SkillGuide, type SkillFile } from "./skill-guide";

const SkillsSection = lazy(() =>
  import("./features/landing/skills-section").then(({ SkillsSection }) => ({
    default: SkillsSection,
  })),
);

const guidesByPath = import.meta.glob<SkillFile[]>(
  "../../../extension/skills/chief-os-*/SKILL.md",
  {
    query: "?guide",
    import: "default",
  },
);

function Introduction() {
  return (
    <div className="max-w-2xl space-y-6">
      <Text variant="display-lg">How ChiefOS works</Text>
      <Text variant="lead">
        ChiefOS is an add-on for Copilot Cowork. Instead of checking four places for updates, ask
        Cowork for a briefing. Here’s what that looks like on a Monday.
      </Text>
      <blockquote className="rounded-lg bg-card-lemon/60 p-6">
        <p className="mb-2 text-sm font-semibold">An example email from Priya</p>
        “Can you approve the budget before our 3 pm meeting? I need it to finish the slides.”
      </blockquote>
      <ol className="list-decimal space-y-5 pl-5 marker:font-semibold">
        <li className="pl-2">
          <strong>Ask for your morning brief.</strong> ChiefOS checks Outlook, your calendar, Teams
          chats and meeting recaps. Priya needs your decision today, so her request comes before a
          newsletter that just arrived.
        </li>
        <li className="pl-2">
          <strong>Check the original.</strong> Open the budget card to read Priya’s email. If you
          ask for a reply, look in Outlook Drafts. You decide what to send.
        </li>
        <li className="pl-2">
          <strong>Close the task.</strong> Once you’ve replied, choose <b>Mark as done</b>. The
          afternoon recap helps you see what’s still open. Marking a task done never approves a
          budget or sends an email.
        </li>
      </ol>
      <a className="inline-block font-medium underline underline-offset-4" href="?topic=app">
        Try the sample briefing without connecting your account &rarr;
      </a>
    </div>
  );
}

const skillTopics = [...ENTRY_IDS, ...HELPER_IDS].map((skill) => ({
  id: SKILLS[skill].command.slice(1),
  title: skill === "image-prompt" ? "Image prompts" : SKILLS[skill].name,
  Page: lazy(async () => {
    const files =
      await guidesByPath[`../../../extension/skills${SKILLS[skill].command}/SKILL.md`]();
    return {
      default: ({ url }: { url: URL }) => (
        <SkillGuide skill={skill} files={files} reference={url.searchParams.get("reference")} />
      ),
    };
  }),
}));

const topics = [
  { id: "overview", title: "How it works", Page: Introduction },
  { id: "get-started", title: "Set up ChiefOS", Page: GetStartedSection },
  { id: "skills", title: "Which skill to use", Page: SkillsSection },
  ...skillTopics,
  { id: "daily-rhythm", title: "Morning and afternoon", Page: RhythmSection },
  { id: "app", title: "Try a sample briefing", Page: AppSection },
  { id: "scoring", title: "How priorities are chosen", Page: ScoringSection },
  { id: "visuals", title: "Illustrated task list", Page: VisualOutputSection },
  { id: "control", title: "Privacy and permissions", Page: ControlSection },
];

function Docs({ url, navigate }: { url: URL; navigate: (href: string) => void }) {
  const requested = url.searchParams.get("topic");
  const current = topics.find((topic) => topic.id === requested) ?? topics[0];
  const next = topics[topics.indexOf(current) + 1];

  useLayoutEffect(() => {
    document.title = `${current.title} | ChiefOS Docs`;
  }, [current]);

  return (
    <>
      <SiteHeader />
      <div className="mx-auto grid min-h-[75vh] max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12 lg:py-14">
        <nav
          aria-label="Documentation"
          className="self-start lg:sticky lg:top-8 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto"
        >
          <label htmlFor="topic" className="mb-3 block text-sm font-semibold">
            ChiefOS Docs
          </label>
          <select
            id="topic"
            className="w-full rounded-md border border-foreground/20 bg-white p-3 lg:hidden"
            value={current.id}
            onChange={(event) => navigate(`?topic=${event.target.value}`)}
          >
            {topics.map(({ id, title }) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
          <div className="hidden flex-col gap-1 text-sm lg:flex">
            {topics.map(({ id, title }) => (
              <a
                key={id}
                href={`?topic=${id}`}
                aria-current={id === current.id ? "page" : undefined}
                className={`rounded-md px-3 py-2 hover:bg-foreground/5 aria-[current=page]:bg-card-sage aria-[current=page]:font-semibold ${id.startsWith("chief-os-") ? "ml-4 border-l border-foreground/15" : ""}`}
              >
                {title}
              </a>
            ))}
          </div>
        </nav>
        <main className="min-w-0 leading-7">
          <current.Page url={url} />
          {next && (
            <a
              href={`?topic=${next.id}`}
              className="mt-12 block border-t border-foreground/10 pt-6 text-right font-medium hover:underline"
            >
              Next: {next.title} &rarr;
            </a>
          )}
        </main>
      </div>
      <FooterSection />
    </>
  );
}

export default Docs;
