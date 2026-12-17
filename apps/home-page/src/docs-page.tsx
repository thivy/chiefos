import { lazy, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SiteHeader } from "./components/site-header";
import {
  CalendarIcon,
  GaugeIcon,
  ImageIcon,
  ListTodoIcon,
  MailIcon,
  NewspaperIcon,
  PackageIcon,
  ShieldCheckIcon,
} from "./components/icons";
import { ENTRY_IDS, HELPER_IDS, SKILLS } from "./features/landing/skills-flow/skills";
import type { GuideIndex, SkillDocument } from "./skill-guide";
import "./docs.css";

const Introduction = lazy(() => import("./features/docs/introduction"));
const GetStartedSection = lazy(() => import("./features/landing/get-started-section"));
const SkillsSection = lazy(() => import("./features/landing/skills-section"));
const Rhythm = lazy(() => import("./features/docs/rhythm"));
const Sample = lazy(() => import("./features/docs/sample"));
const Priorities = lazy(() => import("./features/docs/priorities"));
const Visuals = lazy(() => import("./features/docs/visuals"));
const Privacy = lazy(() => import("./features/docs/privacy"));

const indexes = import.meta.glob<GuideIndex>("../../../extension/skills/chief-os-*/SKILL.md", {
  query: "?guide-index",
  import: "default",
});
const documents = import.meta.glob<SkillDocument>("../../../extension/skills/chief-os-*/**/*.md", {
  query: "?guide",
  import: "default",
});

const skillTopics = [...ENTRY_IDS, ...HELPER_IDS].map((skill) => {
  const { command, name, Icon } = SKILLS[skill];
  const root = `../../../extension/skills${command}/`;
  const index = indexes[`${root}SKILL.md`];

  // Create stable lazy components once. Only the selected document starts a download.
  const pages = Object.fromEntries(
    Object.entries(documents)
      .filter(([path]) => path.startsWith(root))
      .map(
        ([path, load]) =>
          [
            path,
            lazy(async () => {
              const [{ SkillGuide }, guide, file, gallery, illustrated] = await Promise.all([
                import("./skill-guide"),
                index(),
                load(),
                skill === "image-prompt" ? import("./features/docs/style-thumbnails") : undefined,
                skill === "illustrated-page" ? import("./illustrated-pages") : undefined,
              ]);
              const IllustratedPages = illustrated?.default;
              return {
                default: ({ url }: { url: URL }) => (
                  <SkillGuide
                    skill={skill}
                    guide={guide}
                    file={file}
                    thumbnails={gallery?.thumbnails}
                  >
                    {IllustratedPages && <IllustratedPages style={url.searchParams.get("style")} />}
                  </SkillGuide>
                ),
              };
            }),
          ] as const,
      ),
  );

  return {
    id: command.slice(1),
    title: skill === "image-prompt" ? "Image prompts" : name,
    Icon,
    Page: ({ url }: { url: URL }) => {
      const reference = url.searchParams.get("reference");
      const Page = pages[`${root}references/${reference}`] ?? pages[`${root}SKILL.md`];
      return <Page url={url} />;
    },
  };
});

const groups = [
  {
    name: "Getting started",
    pages: [
      { id: "overview", title: "Introduction", Icon: NewspaperIcon, Page: Introduction },
      { id: "get-started", title: "Set up ChiefOS", Icon: PackageIcon, Page: GetStartedSection },
      { id: "skills", title: "How skills work", Icon: ListTodoIcon, Page: SkillsSection },
    ],
  },
  { name: "Skills", pages: skillTopics },
  {
    name: "Your briefing",
    pages: [
      { id: "daily-rhythm", title: "Morning and afternoon", Icon: CalendarIcon, Page: Rhythm },
      { id: "app", title: "Sample briefing", Icon: MailIcon, Page: Sample },
      { id: "scoring", title: "How priorities are chosen", Icon: GaugeIcon, Page: Priorities },
      { id: "visuals", title: "Illustrated task list", Icon: ImageIcon, Page: Visuals },
      { id: "control", title: "Privacy and permissions", Icon: ShieldCheckIcon, Page: Privacy },
    ],
  },
];

const topics = groups.flatMap(({ name, pages }) => pages.map((page) => ({ ...page, group: name })));

function TopicLinks({ current, query = "" }: { current: string; query?: string }) {
  const term = query.trim().toLowerCase();
  const matches = topics.filter(({ id, title, group }) =>
    `${title} /${id} ${group}`.toLowerCase().includes(term),
  );
  if (!matches.length) return <p className="p-4 text-sm">No matching pages. Try another name.</p>;

  return groups.map(({ name }) => {
    const pages = matches.filter((page) => page.group === name);
    if (!pages.length) return null;
    return (
      <div key={name} className="docs-group">
        <p>{name}</p>
        {pages.map(({ id, title, Icon }) => (
          <a key={id} href={`?topic=${id}`} aria-current={id === current ? "page" : undefined}>
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {title}
          </a>
        ))}
      </div>
    );
  });
}

function PageOutline({
  content,
  hash,
}: {
  content: React.RefObject<HTMLElement | null>;
  hash: string;
}) {
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(
      content.current!.querySelectorAll<HTMLElement>("h2[id], h3[id], .skill-markdown h1[id]"),
    );
    setHeadings(sections);
    if (!sections.length) return;

    const target = sections.find(({ id }) => `#${id}` === hash);
    function update() {
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd && target && target.getBoundingClientRect().top >= 64) {
        setActive(target.id);
        return;
      }
      const heading =
        atEnd && window.scrollY > 0
          ? sections.at(-1)
          : sections.findLast((heading) => heading.getBoundingClientRect().top <= 120);
      setActive((heading ?? sections[0]).id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [content, hash]);

  if (!headings.length) return null;
  return (
    <nav aria-label="On this page" className="docs-outline">
      <p>On this page</p>
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          aria-current={active === heading.id ? "location" : undefined}
          className={heading.tagName === "H3" ? "pl-3" : undefined}
        >
          {heading.textContent}
        </a>
      ))}
    </nav>
  );
}

function Docs({ url }: { url: URL }) {
  const topic = url.searchParams.get("topic");
  const legacyPage =
    topic === "chief-os-image-prompt" &&
    (url.searchParams.get("reference") === "illustrated-page.md" ||
      url.hash === "#illustrated-pages");
  const current =
    topics.find(({ id }) => id === (legacyPage ? "chief-os-illustrated-page" : topic)) ?? topics[0];
  const index = topics.indexOf(current);
  const previous = topics[index - 1];
  const next = topics[index + 1];
  const content = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    document.title = `${current.title} | ChiefOS Docs`;
  }, [current]);

  return (
    <div className="docs">
      <SiteHeader>{(query) => <TopicLinks current={current.id} query={query} />}</SiteHeader>
      <div className="docs-layout">
        <nav aria-label="Documentation" className="docs-sidebar">
          <TopicLinks current={current.id} />
        </nav>
        <main className="min-w-0" id="docs-main">
          <div className="mb-5 flex items-center gap-2 text-sm text-[var(--docs-muted)]">
            <a className="hover:underline" href="docs.html">
              Docs
            </a>
            <span aria-hidden="true">/</span>
            {current.group}
          </div>
          <article ref={content} className="docs-article">
            <current.Page url={url} />
          </article>
          <nav className="docs-pager" aria-label="More pages">
            {previous && (
              <a href={`?topic=${previous.id}`}>
                <span>&larr; Previous</span>
                {previous.title}
              </a>
            )}
            {next && (
              <a href={`?topic=${next.id}`} className="ml-auto text-right">
                <span>Next &rarr;</span>
                {next.title}
              </a>
            )}
          </nav>
        </main>
        <aside className="docs-rail">
          <PageOutline key={url.search} content={content} hash={url.hash} />
        </aside>
      </div>
    </div>
  );
}

export default Docs;
