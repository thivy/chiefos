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
  source: string;
  html: string;
  styleExample?: string;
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
  const cards = files.map((entry) => ({ ...entry, thumbnail: thumbnails?.[entry.name] }));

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
              Choose a sailboat style to copy its example prompt, or explore{" "}
              <a href="?topic=chief-os-illustrated-page#illustrated-pages">Illustrated Page</a> for
              a sequence of scenes.
            </p>
          )}
          <nav
            aria-label="Skill instructions and references"
            className={isGallery ? "docs-gallery" : "docs-references"}
          >
            {cards.map(({ name, title, thumbnail, hasExample }) => (
              <a
                key={name}
                href={`?topic=${topic}${name === "SKILL.md" ? "" : `&reference=${name}`}#${hasExample ? "style-example" : "skill-content"}`}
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
      )}
      {children}
      <section>
        <CopyBlock key={file.name} text={file.source} html={file.html} />
        {(isPage || files.length > 1) && (
          <a
            href={isPage ? "#illustrated-pages" : "#instructions"}
            className="mt-6 inline-block text-sm underline underline-offset-4"
          >
            &uarr; {isPage ? "Illustrated Page examples" : "All instructions and references"}
          </a>
        )}
      </section>
    </>
  );
}

export { SkillGuide, type GuideIndex, type SkillDocument };
