import { useState } from "react";
import doodle from "./assets/illustrated-pages/everyday-doodle.avif";
import storybook from "./assets/illustrated-pages/mid-century-storybook-gouache.avif";
import anime from "./assets/illustrated-pages/nostalgic-anime-background-art.avif";
import inventor from "./assets/illustrated-pages/retro-futurist-inventor-sketch.avif";
import collage from "./assets/illustrated-pages/spectrum-grain-collage.avif";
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
  "illustrated-page": {
    title: "Plan an illustrated page",
    description:
      "Arrange several scenes in one prompt for an image generator. Choose a style, set the reading order and supply the exact text, or ask for a page without text.",
    example:
      "Show a garden growing in three scenes from left to right in Mid-Century Storybook Gouache. Use the same red pot throughout. Caption the scenes “Plant the seed”, “Water the sprout” and “Pick the tomatoes”. No other text.",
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

const styleExamples: Record<string, string> = {
  "bioluminescent-macro-organism.md":
    "Grow a sailboat from translucent marine tissue. Fan fine blue fibres through two ruffled sails and nest a glowing coral-orange cluster of pearls inside the hull. Let smaller forms fade into the midnight-blue water. No text.",
  "blue-glow-halftone.md":
    "Turn the centre fold of an open book into a cresting wave carrying a sailboat off the page. Use black-and-white photo cutouts with a single cobalt glow behind the sails on pale dot-grid paper. No text.",
  "concept-artist-sketch-page.md":
    "Sketch a little blue sailboat with a lime-green sail and an orange pennant. Surround the main study with two smaller views and a close-up of the bow. Hand-letter only “Sail” and “Hull”, each with an arrow to the matching part.",
  "everyday-doodle.md":
    "Turn a real walnut shell into a sailboat with a toothpick mast and a yellow paper sail. Draw a tiny ink sailor in a teal shirt bracing both feet inside the shell and leaning back to pull the rigging. Add a few ink ripples. No text.",
  "luminous-glitch-hologram.md":
    "Suspend a delicate glass sailboat above a glossy black surface. Light it from within with a violet glow and let the left edges of the sails and hull dissolve into drifting square pixels. Keep the reflection faint. No text.",
  "mid-century-storybook-gouache.md":
    "Show a wide-eyed penguin peering over the side of a striped orange sailboat. Give it an oversized teal sail and a lime pennant. Float the boat on a small patch of blue crayon waves with wide cream margins. No text.",
  "nostalgic-anime-background-art.md":
    "Look down through sunlit leaves at a weathered blue sailboat moored beside a stone quay. Give it a brick-red mainsail and a cream jib. Show dappled shadows across the deck and stones beneath clear turquoise water. No text.",
  "prism-grain-silhouette.md":
    "Place a tiny faceless figure in a dark coat on a lavender plinth, looking up at a huge white paper sailboat floating overhead. Refract a single rainbow across the folded sails. Keep the scene quiet and airy. No text.",
  "retro-futurist-inventor-sketch.md":
    "Design a wind-powered land sailboat with an orange hull, a lime sail and three wheels on spring suspension. Trace the airflow and wheel motion with pencil arcs. Handwrite only “Wind” beside the airflow and “Spring” pointing to the front suspension.",
  "scientific-editorial.md":
    "Illustrate a sailboat with a cutaway nautilus shell for a hull. Echo the curved chambers in the translucent sails and connect one chamber wall to a circular magnified detail. Use ink and watercolour on ivory paper. No text.",
  "scratchy-ink-single-spot-colour.md":
    "Draw a small sailboat with a tiny bird perched on its bow. Use loose black pen strokes and a few ripples on white paper. Colour only the little pennant at the masthead bubblegum pink. No text.",
  "spectrum-grain-collage.md":
    "Layer a monochrome sailboat over cutouts of a breaking wave and a cloud. Set a grainy violet disc and a smaller orange sun behind the sails. Add one thin black orbit and a few lime sparks on cream paper. No text.",
  "technical-blueprint-pen-and-wash.md":
    "Draw a side view of a sailboat with a cutaway exposing the ribs above the keel. Wash one sail in cobalt with a small yellow patch. Use thin leaders to label only “MAST” and “KEEL”. Omit dimensions.",
  "whimsical-folk-art-acrylic.md":
    "Paint a chunky red sailboat with vermilion and yellow sails on rolling turquoise waves. Wrap the hull in white swirls, dots and colourful teardrops. Stack purple hills and scalloped cream clouds behind it. No text.",
};

const pageExamples = [
  {
    id: "everyday-doodle",
    title: "Everyday Doodle",
    image: doodle,
    scenes:
      "Tiny ink sailors handle a real folded map, a walnut-shell boat with a paper sail, a brass telescope and a rope on a metal cleat.",
  },
  {
    id: "mid-century-storybook-gouache",
    title: "Mid-Century Storybook Gouache",
    image: storybook,
    scenes:
      "Follow one penguin in a red cap as it reads a map, hoists a teal sail, looks through a yellow telescope and ties a rope to a plum post.",
  },
  {
    id: "nostalgic-anime-background-art",
    title: "Nostalgic Anime Background Art",
    image: anime,
    scenes:
      "Show a map on a sunlit quay, a blue boat with a red sail, a spyglass facing a lighthouse and a rope around a weathered blue bollard.",
  },
  {
    id: "retro-futurist-inventor-sketch",
    title: "Retro-Futurist Inventor Sketch",
    image: inventor,
    scenes:
      "Sketch a hand-cranked map, a hinged sail with a winch, a telescopic spyglass on a tripod and a mechanical rope winder.",
  },
  {
    id: "spectrum-grain-collage",
    title: "Spectrum Grain Collage",
    image: collage,
    scenes:
      "Arrange grainy monochrome cutouts of a chart and compass, a sailboat, a spyglass facing a lighthouse and a rope on a bollard. Add violet, orange and lime accents.",
  },
];

const pageCaptions = ["Plan the trip", "Raise the sail", "Spot the shore", "Tie the rope"];

function SailingPage({ image }: { image: string }) {
  return (
    <div className="relative" aria-hidden="true">
      <img
        src={image}
        alt=""
        width={480}
        height={720}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
      <svg
        viewBox="0 0 240 360"
        className="absolute inset-0 w-full"
        textAnchor="middle"
        fill="#1A1A1A"
        fontFamily="Segoe UI Variable Display, Segoe UI, Arial, sans-serif"
        fontWeight="400"
        fontSize="12"
      >
        <text
          x="120"
          y="34"
          fontFamily="Segoe Serif Display, Georgia, serif"
          fontSize="36"
          letterSpacing="-1"
        >
          Sailing <tspan fontStyle="italic">day</tspan>
        </text>
        {pageCaptions.map((caption, index) => (
          <text key={caption} x={index % 2 === 0 ? 60 : 180} y={index < 2 ? 186 : 345}>
            {caption}
          </text>
        ))}
      </svg>
    </div>
  );
}

function CopyBlock({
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

function IllustratedPages({ style }: { style: string | null }) {
  const selected = pageExamples.find(({ id }) => id === style);
  const { command } = SKILLS["illustrated-page"];
  return (
    <section>
      <h2 id="illustrated-pages">Illustrated Page examples</h2>
      <p>
        One page, four scenes. The artwork changes, but the type follows the{" "}
        <a href="?topic=chief-os-powerpoint&reference=design-system.md#typography">
          PowerPoint Design System
        </a>
        . Choose a style to copy its sailing-day example. For a single illustration, see{" "}
        <a href="?topic=chief-os-image-prompt#instructions">Image prompts</a>.
      </p>
      <nav className="docs-gallery docs-pages" aria-label="Illustrated Page examples">
        {pageExamples.map(({ id, title, image }) => (
          <a
            key={id}
            className="docs-thumbnail"
            href={`?topic=${command.slice(1)}&style=${id}#page-example`}
            aria-current={selected?.id === id ? "page" : undefined}
          >
            <SailingPage image={image} />
            <span>
              {selected?.id === id && (
                <CircleCheckIcon aria-hidden="true" className="mr-1 inline size-4" />
              )}
              {title}
            </span>
          </a>
        ))}
      </nav>
      {selected && (
        <div className="mt-6">
          <CopyBlock
            key={selected.id}
            heading={{ id: "page-example", title: selected.title }}
            text={`${command} Compose one page prompt in ${selected.title} style. Follow the PowerPoint Design System typography: title it “Sailing day” in Segoe Serif Display (Georgia fallback), with only “day” italic. Arrange four scenes in two rows, left to right, with clear space and no dividing lines. ${selected.scenes} Set these exact captions in regular Segoe UI Variable Display (Segoe UI, then Arial fallback) below the matching scenes: ${pageCaptions.map((caption) => `“${caption}”`).join(", ")}. Keep the artwork itself text-free. No other words or numbers.`}
          />
        </div>
      )}
    </section>
  );
}

function SkillGuide({
  skill,
  files,
  params,
}: {
  skill: SkillId;
  files: SkillFile[];
  params: URLSearchParams;
}) {
  const { title, description, example } = guides[skill];
  const { command } = SKILLS[skill];
  const file = files.find(({ name }) => name === params.get("reference")) ?? files[0];
  const topic = command.slice(1);
  const isGallery = skill === "image-prompt";
  const isPage = skill === "illustrated-page";
  const styleExample = isGallery && styleExamples[file.name];
  const cards = files.map(({ name, title }) => ({
    name,
    title,
    thumbnail: isGallery
      ? thumbnails[`./assets/image-prompts/${name.replace(/\.md$/, ".avif")}`]
      : undefined,
  }));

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
            {cards.map(({ name, title, thumbnail }) => (
              <a
                key={name}
                href={`?topic=${topic}${name === "SKILL.md" ? "" : `&reference=${name}`}#${isGallery && styleExamples[name] ? "style-example" : "skill-content"}`}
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
          {styleExample && (
            <div className="mt-6">
              <CopyBlock
                key={file.name}
                heading={{ id: "style-example", title: file.title }}
                text={`${command} Compose one image prompt in ${file.title} style. ${styleExample}`}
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
      {isPage && <IllustratedPages style={params.get("style")} />}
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

export { SkillGuide, type SkillFile };
