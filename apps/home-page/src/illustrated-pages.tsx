import doodle from "./assets/illustrated-pages/everyday-doodle.avif";
import storybook from "./assets/illustrated-pages/mid-century-storybook-gouache.avif";
import anime from "./assets/illustrated-pages/nostalgic-anime-background-art.avif";
import inventor from "./assets/illustrated-pages/retro-futurist-inventor-sketch.avif";
import collage from "./assets/illustrated-pages/spectrum-grain-collage.avif";
import wideDoodle from "./assets/illustrated-pages/wide/everyday-doodle.avif";
import wideStorybook from "./assets/illustrated-pages/wide/mid-century-storybook-gouache.avif";
import wideAnime from "./assets/illustrated-pages/wide/nostalgic-anime-background-art.avif";
import wideInventor from "./assets/illustrated-pages/wide/retro-futurist-inventor-sketch.avif";
import wideCollage from "./assets/illustrated-pages/wide/spectrum-grain-collage.avif";
import { CopyBlock } from "./components/copy-block";
import { CircleCheckIcon } from "./components/icons";
import { SKILLS } from "./features/landing/skills-flow/skills";

const pageExamples = [
  {
    id: "everyday-doodle",
    title: "Everyday Doodle",
    image: doodle,
    preview: wideDoodle,
    scenes:
      "Follow a tiny ink pilot in a teal shirt as she holds a striped windsock, packs an apple in a wicker basket, lifts off beneath a real orange and floats over ink hills in the same fruit balloon.",
  },
  {
    id: "mid-century-storybook-gouache",
    title: "Mid-Century Storybook Gouache",
    image: storybook,
    preview: wideStorybook,
    scenes:
      "Follow a plum owl in a lime scarf as it checks an orange windsock, packs an apple in a yellow basket, lifts off in a tangerine and sky-blue hot-air balloon and flies over teal hills.",
  },
  {
    id: "nostalgic-anime-background-art",
    title: "Nostalgic Anime Background Art",
    image: anime,
    preview: wideAnime,
    scenes:
      "Show a windsock on a mossy wall, a picnic basket among wildflowers, a red, cream and cobalt hot-air balloon rising from a meadow and the same balloon above a village in the hills.",
  },
  {
    id: "retro-futurist-inventor-sketch",
    title: "Retro-Futurist Inventor Sketch",
    image: inventor,
    preview: wideInventor,
    scenes:
      "Sketch a windsock on a geared mast, a picnic hamper with mechanical hinges, an orange and olive hot-air balloon lifting a propeller-driven scooter and the same craft over teal hills.",
  },
  {
    id: "spectrum-grain-collage",
    title: "Spectrum Grain Collage",
    image: collage,
    preview: wideCollage,
    scenes:
      "Arrange grainy monochrome cutouts of a striped windsock, a full picnic hamper, a striped hot-air balloon lifting off the grass and the same balloon above mountain ridges. Add violet, orange and lime accents.",
  },
];

const pageCaptions = ["Check the wind", "Pack a picnic", "Lift off", "Fly over hills"];

function BalloonPage({
  example,
  wide = false,
}: {
  example: (typeof pageExamples)[number];
  wide?: boolean;
}) {
  const columns = wide ? [127, 353] : [60, 180];
  const rows = wide ? [146, 261] : [186, 345];
  return (
    <div
      className={
        wide
          ? "relative mt-4 overflow-hidden rounded-[0.875rem] ring-1 ring-foreground/10"
          : "relative"
      }
      aria-hidden={!wide}
    >
      <img
        src={wide ? example.preview : example.image}
        alt={wide ? `Balloon ride in ${example.title} style. ${pageCaptions.join(". ")}.` : ""}
        width={wide ? 1440 : 480}
        height={wide ? 810 : 720}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
      <svg
        viewBox={wide ? "0 0 480 270" : "0 0 240 360"}
        aria-hidden="true"
        className="absolute inset-0 w-full"
        textAnchor="middle"
        fill="#1A1A1A"
        fontFamily="Segoe UI Variable Display, Segoe UI, Arial, sans-serif"
        fontWeight="400"
        fontSize="12"
      >
        <text
          x="50%"
          y="34"
          fontFamily="Segoe Serif Display, Georgia, serif"
          fontSize="36"
          letterSpacing="-1"
        >
          Balloon <tspan fontStyle="italic">ride</tspan>
        </text>
        {pageCaptions.map((caption, index) => (
          <text key={caption} x={columns[index % 2]} y={rows[index < 2 ? 0 : 1]}>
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
        . Choose a style to copy its balloon ride example. For a single illustration, see{" "}
        <a href="?topic=chief-os-image-prompt#instructions">Image prompts</a>.
      </p>
      <nav
        className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-3"
        aria-label="Illustrated Page examples"
      >
        {pageExamples.map((example) => (
          <a
            key={example.id}
            className="relative overflow-hidden rounded-xl border border-foreground/10 bg-card text-sm leading-[1.4] font-medium text-foreground hover:border-foreground/70 aria-[current]:border-foreground aria-[current]:bg-card-sage [&_img]:border-b [&_img]:border-foreground/10 [&>span]:block [&>span]:p-3"
            href={`?topic=${command.slice(1)}&style=${example.id}#page-example`}
            aria-current={selected?.id === example.id ? "page" : undefined}
          >
            <BalloonPage example={example} />
            <span>
              {selected?.id === example.id && (
                <CircleCheckIcon aria-hidden="true" className="mr-1 inline size-4" />
              )}
              {example.title}
            </span>
          </a>
        ))}
      </nav>
      {selected && (
        <div key={selected.id} className="mt-6">
          <CopyBlock
            heading={{ id: "page-example", title: selected.title }}
            text={`${command} Compose one page prompt in ${selected.title} style. Follow the PowerPoint Design System typography: title it “Balloon ride” in Segoe Serif Display (Georgia fallback), with only “ride” italic. Arrange four scenes in two rows, left to right, with clear space and no dividing lines. ${selected.scenes} Set these exact captions in regular Segoe UI Variable Display (Segoe UI, then Arial fallback) below the matching scenes: ${pageCaptions.map((caption) => `“${caption}”`).join(", ")}. Keep the artwork itself text-free. No other words or numbers.`}
          />
          <a
            href="#skill-content"
            className="mt-3 inline-block text-sm underline underline-offset-4"
          >
            Read the page instructions
          </a>
          <BalloonPage example={selected} wide />
        </div>
      )}
    </section>
  );
}
