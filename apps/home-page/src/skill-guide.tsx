import type { ReactNode } from "react";
import type { Guide } from "../guide-content";
import { CopyBlock } from "./components/copy-block";
import type { SkillId } from "./features/landing/skills-flow/reducer";
import { SKILLS, skillTitle } from "./features/landing/skills-flow/skills";

interface GuideIndex extends Guide {
  files: { name: string; title: string; hasExample: boolean }[];
}

interface SkillDocument {
  name: string;
  title: string;
  source?: string;
  html: string;
  styleExample?: { prompt: string; preview: string };
}

function FileIcon({ folder = false }: { folder?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="size-4 shrink-0"
    >
      {folder ? (
        <path
          className="fill-card-lemon"
          d="M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"
        />
      ) : (
        <path d="M14 2H6a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7L14 2Zm0 0v5h5M9 12h6m-6 4h4" />
      )}
    </svg>
  );
}

function SkillFiles({
  topic,
  files,
  selected,
  thumbnails,
}: {
  topic: string;
  files: GuideIndex["files"];
  selected: string;
  thumbnails?: Record<string, string>;
}) {
  const [main, ...references] = files;

  function fileLink({ name, title, hasExample }: GuideIndex["files"][number]) {
    const thumbnail = thumbnails?.[name];
    const reference = name === main.name ? "" : `&reference=${name}`;
    const href = `?topic=${topic}${reference}#${hasExample ? "style-example" : "skill-content"}`;
    return (
      <li key={name}>
        <a
          className="grid min-h-10 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-1 rounded-[0.45rem] px-2 py-2.5 text-foreground hover:bg-background has-[img]:grid-cols-[auto_minmax(0,1fr)] has-[img]:grid-rows-2 has-[img]:gap-x-3.5 has-[img]:py-2 aria-[current]:bg-card-sage aria-[current]:font-[550] sm:grid-cols-[auto_minmax(0,1fr)_auto] [&_img]:row-span-2 [&_img]:h-auto [&_img]:w-14 [&_img]:rounded-md [&_img]:border [&_img]:border-foreground/10 [&_span+span]:col-start-2 [&_span+span]:text-[0.8125rem] sm:[&_span+span]:col-auto sm:[&_span+span]:text-sm has-[img]:[&_span:first-of-type]:self-end has-[img]:[&_span:last-child]:self-start"
          href={href}
          aria-current={selected === name ? "page" : undefined}
        >
          {thumbnail ? (
            <img src={thumbnail} alt="" width={416} height={520} loading="lazy" decoding="async" />
          ) : (
            <FileIcon />
          )}
          <span className="font-mono">{name}</span>
          {(!thumbnails || name !== main.name) && (
            <span className="text-foreground/70">{title}</span>
          )}
        </a>
      </li>
    );
  }

  return (
    <section>
      <h2 id="instructions">Skill files</h2>
      {thumbnails && (
        <p>
          Choose a style to copy its hot-air balloon prompt, or explore{" "}
          <a href="?topic=chief-os-illustrated-page#illustrated-pages">Illustrated Page</a> for a
          sequence of scenes.
        </p>
      )}
      <nav
        className="mt-5 overflow-hidden rounded-xl border border-foreground/10 bg-card text-sm leading-[1.4] [&_ul_ul]:ml-4 [&_ul_ul]:border-l [&_ul_ul]:border-foreground/10 [&_ul_ul]:pl-4 [&_ul_ul_li]:relative [&_ul_ul_li]:before:absolute [&_ul_ul_li]:before:top-1/2 [&_ul_ul_li]:before:-left-4 [&_ul_ul_li]:before:w-3 [&_ul_ul_li]:before:border-t [&_ul_ul_li]:before:border-foreground/10 [&>ul]:p-2"
        aria-label="Skill instructions and references"
      >
        <div className="flex items-center gap-2 border-b border-foreground/10 bg-background px-4 py-3">
          <FileIcon folder />
          <span className="font-mono font-medium">{topic}</span>
          <span className="ml-auto shrink-0 text-xs text-foreground/70">
            {files.length} {files.length === 1 ? "file" : "files"}
          </span>
        </div>
        <ul>
          {fileLink(main)}
          {references.length > 0 && (
            <li>
              <div className="flex items-center gap-2 px-2 py-2 font-mono">
                <FileIcon folder />
                references
              </div>
              <ul>{references.map(fileLink)}</ul>
            </li>
          )}
        </ul>
      </nav>
    </section>
  );
}

function SkillGuide({
  skill,
  guide,
  file,
  thumbnails,
  children,
}: {
  skill: SkillId;
  guide: GuideIndex;
  file: SkillDocument;
  thumbnails?: Record<string, string>;
  children?: ReactNode;
}) {
  const { title, description, dependencies, example, files } = guide;
  const { command } = SKILLS[skill];
  const topic = command.slice(1);
  const isGallery = skill === "image-prompt";
  const isPage = skill === "illustrated-page";

  return (
    <>
      <h1>{title}</h1>
      <p>{description}</p>
      <section>
        <h2 id="dependencies">Depends on</h2>
        {dependencies.length ? (
          <ul className="mt-5 space-y-2">
            {dependencies.map(({ skill, purpose }) => (
              <li key={skill}>
                <a href={`?topic=${SKILLS[skill].command.slice(1)}`}>{skillTitle(skill)}</a>:{" "}
                {purpose}
              </li>
            ))}
          </ul>
        ) : (
          <p>This skill works on its own. It needs no other ChiefOS skills.</p>
        )}
      </section>
      <section>
        <CopyBlock text={`${command} ${example}`} />
      </section>
      <SkillFiles topic={topic} files={files} selected={file.name} thumbnails={thumbnails} />
      {file.styleExample && (
        <div className="mt-6">
          <CopyBlock
            key={file.name}
            heading={{ id: "style-example", title: file.title }}
            text={`${command} Compose one image prompt in ${file.title} style. ${file.styleExample.prompt}`}
          />
          <a
            href="#skill-content"
            className="mt-3 inline-block text-sm underline underline-offset-4"
          >
            Read the style instructions
          </a>
          <img
            src={file.styleExample.preview}
            alt={`Hot-air balloon in the ${file.title} style`}
            width={1440}
            height={810}
            loading="lazy"
            decoding="async"
            className="mt-4 h-auto w-full rounded-[0.875rem] ring-1 ring-foreground/10"
          />
        </div>
      )}
      {children}
      <section>
        {isGallery && file.source !== undefined && (
          <CopyBlock key={file.name} text={file.source} skill />
        )}
        <div
          id={isGallery ? undefined : "skill-content"}
          className="skill-markdown mt-6 border-t border-foreground/10 pt-7 [&_:is(h2,h3)]:mt-9 [&_:is(ol,ul)]:list-[revert] [&_:is(ol,ul)]:pl-6 [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/70 [&_a]:underline-offset-[0.22em] [&_a:hover]:decoration-current [&_h1]:text-2xl [&_li+li]:mt-2.5 [&_li>*+*]:mt-2.5 [&>*+*]:mt-5"
          dangerouslySetInnerHTML={{ __html: file.html }}
        />
        {(isPage || files.length > 1) && (
          <a
            href={isPage ? "#illustrated-pages" : "#instructions"}
            className="mt-6 inline-block text-sm underline underline-offset-4"
          >
            &uarr; {isPage ? "Illustrated Page examples" : "Skill files"}
          </a>
        )}
      </section>
    </>
  );
}

export { SkillGuide, type GuideIndex, type SkillDocument };
