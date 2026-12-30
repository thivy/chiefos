import type { ReactNode } from "react";
import { useStore } from "zustand";
import type { Guide, StoryScene } from "../guide-content";
import { CopyBlock } from "./components/copy-block";
import { ImageCarousel, type CarouselImage } from "./components/image-carousel";
import { useScopedStore } from "./use-scoped-store";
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
  styleExample?: {
    prompt: string;
    omitRatio?: boolean;
    note?: string;
    images: (CarouselImage | (CarouselImage & StoryScene))[];
  };
}

function styleShortcut(name: string, files: GuideIndex["files"]) {
  const style = name.replace(/\.md$/, "");
  for (let length = 2; length < style.length; length++) {
    const prefix = style.slice(0, length);
    if (!files.some((file) => file.name !== name && file.name.startsWith(prefix))) {
      return `--${prefix}`;
    }
  }
  return `--${style}`;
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
            <span className="text-foreground/70">
              {title}{" "}
              {hasExample && (
                <code className="ml-1 text-foreground">{styleShortcut(name, files)}</code>
              )}
            </span>
          )}
        </a>
      </li>
    );
  }

  function styleCard({ name, title, hasExample }: GuideIndex["files"][number]) {
    const thumbnail = thumbnails?.[name];
    return (
      <li key={name}>
        <a
          className="flex h-full flex-col gap-2 rounded-lg p-1.5 text-foreground hover:bg-background aria-[current]:bg-card-sage"
          href={`?topic=${topic}&reference=${name}#${hasExample ? "style-example" : "skill-content"}`}
          aria-current={selected === name ? "page" : undefined}
        >
          {thumbnail ? (
            <img
              className="aspect-[4/5] h-auto w-full rounded-md border border-foreground/10 object-cover"
              src={thumbnail}
              alt=""
              width={416}
              height={520}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <FileIcon />
          )}
          <span className="flex items-baseline justify-between gap-2 px-0.5">
            <span className="truncate font-[550]">{title}</span>
            {hasExample && <code className="text-xs">{styleShortcut(name, files)}</code>}
          </span>
          <span className="-mt-1.5 truncate px-0.5 font-mono text-xs text-foreground/70">
            {name}
          </span>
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
              {!thumbnails && <ul>{references.map(fileLink)}</ul>}
            </li>
          )}
        </ul>
        {thumbnails && references.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{references.map(styleCard)}</ul>
        )}
      </nav>
    </section>
  );
}

function StyleExample({
  title,
  command,
  example,
}: {
  title: string;
  command: string;
  example: NonNullable<SkillDocument["styleExample"]>;
}) {
  const selection = useScopedStore(() => 0);
  const index = useStore(selection);
  const image = example.images[index];
  const scene = image && "story" in image ? image : undefined;
  const ratio = example.images.length && !example.omitRatio ? "16:9 " : "";
  const prompt = `${command} ${ratio}${example.prompt}`;

  return (
    <div className="mt-6">
      {scene ? (
        <h3 id="style-example">{title}</h3>
      ) : (
        <CopyBlock heading={{ id: "style-example", title }} text={prompt} />
      )}
      {example.note && <p className="mt-3 text-sm">{example.note}</p>}
      <a href="#skill-content" className="mt-3 inline-block text-sm underline underline-offset-4">
        Read the style instructions
      </a>
      {image && (
        <ImageCarousel
          label={`${title} examples`}
          images={example.images}
          index={index}
          onSelect={selection.setState}
        />
      )}
      {scene && (
        <div className="mt-4 space-y-5">
          <p aria-live="polite">{scene.story}</p>
          <CopyBlock
            key={scene.src}
            heading={{ id: "scene-prompt", title: "Scene prompt" }}
            text={`${prompt} ${scene.prompt}`}
          />
        </div>
      )}
    </div>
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
      {isGallery && (
        <section>
          <h2 id="shortcuts">Image shortcuts</h2>
          <p>
            Put options before your subject in Cowork. Here, <code>--bl</code> selects Blueprint and{" "}
            <code>--r 9:6</code> sets a landscape ratio of <code>3:2</code>. For the short version,
            use <code>--bl 9:6</code>.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Style.</strong> Use one shortcut from the list below or the full name, like{" "}
              <code>--blueprint</code>. Start with at least two letters. If you enter{" "}
              <code>--co</code>, ChiefOS lists Cobalt (<code>--cob</code>), Codex (
              <code>--cod</code>) and Collage (<code>--col</code>). Use <code>--ink</code> or{" "}
              <code>--inv</code> instead of <code>--in</code>.
            </li>
            <li>
              <strong>Ratio.</strong> Use positive whole numbers for width and height. Put{" "}
              <code>9:16</code> directly after the style for a portrait, or use{" "}
              <code>--r 9:16</code> or <code>--ratio 9:16</code>. The ratio goes in the settings,
              not the prompt. If two ratios conflict, ChiefOS stops. For example,{" "}
              <code>--slide</code> can’t be combined with <code>--r 9:16</code>.
            </li>
            <li>
              <strong>Clear space.</strong> <code>--space left:55%</code> keeps the left 55% blank
              and puts the subject on the right. Choose left, right, top or bottom and 1–99%.
            </li>
            <li>
              <strong>No lettering.</strong> <code>--no-text</code> removes labels, numbers and
              their arrows. Dictionary needs captions, so it can’t use this option or{" "}
              <code>--slide</code>.
            </li>
            <li>
              <strong>Help.</strong> Type <code>{command} --help</code> to see styles, shortcuts and
              examples without writing a prompt.
            </li>
          </ul>
          <div className="mt-6">
            <CopyBlock
              heading={{ id: "slide-example", title: "Leave room for slide text" }}
              text={`${command} --bl --slide --space left:55% A vintage camera with a cutaway lens`}
            />
          </div>
          <p>
            <code>--slide</code> sets 16:9, an opaque sage background and no lettering. It keeps the
            whole subject at least 5% from the edges. Add editable text in PowerPoint later.
          </p>
        </section>
      )}
      <SkillFiles topic={topic} files={files} selected={file.name} thumbnails={thumbnails} />
      {file.styleExample && (
        <StyleExample
          key={file.name}
          title={file.title}
          command={`${command} ${styleShortcut(file.name, files)}`}
          example={file.styleExample}
        />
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
