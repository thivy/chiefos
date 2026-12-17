import type { ReactNode } from "react";
import { CopyBlock } from "./components/copy-block";
import { CircleCheckIcon } from "./components/icons";
import type { SkillId } from "./features/landing/skills-flow/reducer";
import { SKILLS } from "./features/landing/skills-flow/skills";

interface GuideIndex {
  title: string;
  description: string;
  example: string;
  files: { name: string; title: string; hasExample: boolean }[];
}

interface SkillDocument {
  name: string;
  title: string;
  source?: string;
  html: string;
  styleExample?: string;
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
          fill="var(--card-lemon)"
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
}: {
  topic: string;
  files: GuideIndex["files"];
  selected: string;
}) {
  const [main, ...references] = files;

  function fileLink({ name, title }: GuideIndex["files"][number]) {
    const href = `?topic=${topic}${name === main.name ? "" : `&reference=${name}`}#skill-content`;
    return (
      <li key={name}>
        <a className="docs-file" href={href} aria-current={selected === name ? "page" : undefined}>
          <FileIcon />
          <span className="font-mono">{name}</span>
          <span className="text-[var(--docs-muted)]">{title}</span>
        </a>
      </li>
    );
  }

  return (
    <section>
      <h2 id="instructions">Skill files</h2>
      <nav className="docs-files" aria-label="Skill instructions and references">
        <div className="flex items-center gap-2 border-b border-[var(--docs-line)] bg-[var(--docs-soft)] px-4 py-3">
          <FileIcon folder />
          <span className="font-mono font-medium">{topic}</span>
          <span className="ml-auto shrink-0 text-xs text-[var(--docs-muted)]">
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
  const { title, description, example, files } = guide;
  const { command } = SKILLS[skill];
  const topic = command.slice(1);
  const isGallery = skill === "image-prompt";
  const isPage = skill === "illustrated-page";

  return (
    <>
      <h1>{title}</h1>
      <p>{description}</p>
      <section>
        <CopyBlock text={`${command} ${example}`} />
      </section>
      {isGallery ? (
        <section>
          <h2 id="instructions">Style gallery</h2>
          <p>
            Choose a sailboat style to copy its example prompt, or explore{" "}
            <a href="?topic=chief-os-illustrated-page#illustrated-pages">Illustrated Page</a> for a
            sequence of scenes.
          </p>
          <nav aria-label="Skill instructions and references" className="docs-gallery">
            {files.map(({ name, title, hasExample }) => (
              <a
                key={name}
                href={`?topic=${topic}${name === "SKILL.md" ? "" : `&reference=${name}`}#${hasExample ? "style-example" : "skill-content"}`}
                aria-current={name === file.name ? "page" : undefined}
                className={thumbnails?.[name] ? "docs-thumbnail" : "docs-reference"}
              >
                {thumbnails?.[name] && (
                  <img
                    src={thumbnails[name]}
                    alt=""
                    width={416}
                    height={520}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                )}
                <span>{name === "SKILL.md" ? name : title}</span>
                {name === file.name && (
                  <CircleCheckIcon aria-hidden="true" className="size-4 shrink-0" />
                )}
              </a>
            ))}
          </nav>
          {file.styleExample && (
            <div className="mt-6">
              <CopyBlock
                key={file.name}
                heading={{ id: "style-example", title: file.title }}
                text={`${command} Compose one image prompt in ${file.title} style. ${file.styleExample}`}
              />
              <a
                href="#skill-content"
                className="mt-3 inline-block text-sm underline underline-offset-4"
              >
                Read the style instructions
              </a>
            </div>
          )}
        </section>
      ) : (
        <SkillFiles topic={topic} files={files} selected={file.name} />
      )}
      {children}
      <section>
        {isGallery && file.source !== undefined && (
          <CopyBlock key={file.name} text={file.source} skill />
        )}
        <div
          id={isGallery ? undefined : "skill-content"}
          className="skill-markdown"
          dangerouslySetInnerHTML={{ __html: file.html }}
        />
        {(isPage || files.length > 1) && (
          <a
            href={isPage ? "#illustrated-pages" : "#instructions"}
            className="mt-6 inline-block text-sm underline underline-offset-4"
          >
            &uarr;{" "}
            {isPage
              ? "Illustrated Page examples"
              : isGallery
                ? "All instructions and references"
                : "Skill files"}
          </a>
        )}
      </section>
    </>
  );
}

export { SkillGuide, type GuideIndex, type SkillDocument };
