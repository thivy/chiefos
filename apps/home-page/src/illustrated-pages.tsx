import doodle from "./assets/illustrated-pages/everyday-doodle.avif";
import storybook from "./assets/illustrated-pages/mid-century-storybook-gouache.avif";
import anime from "./assets/illustrated-pages/nostalgic-anime-background-art.avif";
import inventor from "./assets/illustrated-pages/retro-futurist-inventor-sketch.avif";
import collage from "./assets/illustrated-pages/spectrum-grain-collage.avif";
import { CopyBlock } from "./components/copy-block";
import { CircleCheckIcon } from "./components/icons";
import { SKILLS } from "./features/landing/skills-flow/skills";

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

export default function IllustratedPages({ style }: { style: string | null }) {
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
