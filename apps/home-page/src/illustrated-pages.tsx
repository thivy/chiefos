import doodle from "./assets/illustrated-pages/everyday-doodle.avif";
import storybook from "./assets/illustrated-pages/mid-century-storybook-gouache.avif";
import anime from "./assets/illustrated-pages/nostalgic-anime-background-art.avif";
import inventor from "./assets/illustrated-pages/retro-futurist-inventor-sketch.avif";
import collage from "./assets/illustrated-pages/spectrum-grain-collage.avif";
import blueprint from "./assets/illustrated-pages/technical-blueprint-pen-and-wash.avif";
import wideDoodle from "./assets/illustrated-pages/wide/everyday-doodle.avif";
import wideStorybook from "./assets/illustrated-pages/wide/mid-century-storybook-gouache.avif";
import wideAnime from "./assets/illustrated-pages/wide/nostalgic-anime-background-art.avif";
import wideInventor from "./assets/illustrated-pages/wide/retro-futurist-inventor-sketch.avif";
import wideCollage from "./assets/illustrated-pages/wide/spectrum-grain-collage.avif";
import wideBlueprint from "./assets/illustrated-pages/wide/technical-blueprint-pen-and-wash.avif";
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
      "Follow a tiny ink pilot in a teal shirt as she holds a striped windsock, packs an apple in a wicker basket, lifts off beneath a real orange and floats over ink hills in the same fruit balloon. Tuck a knot and ribbon under the windsock, a weave study beside the basket and a citrus slice beneath the orange.",
  },
  {
    id: "mid-century-storybook-gouache",
    title: "Mid-Century Storybook Gouache",
    image: storybook,
    preview: wideStorybook,
    scenes:
      "Follow a plum owl in a lime scarf as it checks an orange windsock, packs an apple in a yellow basket, lifts off in a tangerine and sky-blue hot-air balloon and flies over teal hills. Scatter leaves in the breeze, nest sandwiches beneath the handle and echo the balloon’s bunting in tiny triangles.",
  },
  {
    id: "nostalgic-anime-background-art",
    title: "Nostalgic Anime Background Art",
    image: anime,
    preview: wideAnime,
    scenes:
      "Show a windsock on a mossy wall, a picnic basket among wildflowers, a red, cream and cobalt hot-air balloon rising from a meadow and the same balloon above a village in the hills. Tuck flower studies beside the wall and basket, a coil of rope in the grass and a bridge between the hills.",
  },
  {
    id: "retro-futurist-inventor-sketch",
    title: "Retro-Futurist Inventor Sketch",
    image: inventor,
    preview: wideInventor,
    scenes:
      "Sketch a windsock on a geared mast, a picnic hamper with mechanical hinges, an orange and olive hot-air balloon lifting a propeller-driven scooter and the same craft over teal hills. Fit small studies of gears, springs and a propeller into the curves of the inventions. Trace moving parts with pencil arcs.",
  },
  {
    id: "spectrum-grain-collage",
    title: "Spectrum Grain Collage",
    image: collage,
    preview: wideCollage,
    scenes:
      "Arrange grainy monochrome cutouts of a striped windsock, a full picnic hamper, a striped hot-air balloon lifting off the grass and the same balloon above mountain ridges. Layer violet discs and orange suns behind the cutouts. Nest a ribbon, an apple slice, a mooring line and cloud scraps in the gaps. Trail lime squares from the edges.",
  },
  {
    id: "technical-blueprint-pen-and-wash",
    title: "Technical Blueprint Pen-and-Wash",
    image: blueprint,
    preview: wideBlueprint,
    scenes:
      "Draw four cutaways on white drafting paper: the swivel inside a striped windsock mast, the insulated tray in a picnic hamper, the load tapes above a balloon’s burner and the crown vent of the same balloon over contour hills. Tuck small studies of bearings, hinges, coils and pulleys beside the matching parts. Leave at least 60% as black linework. Brush cobalt and tomato red over selected panels. Omit dimensions and part labels.",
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
  const positions = wide
    ? [
        [71, 185],
        [183, 247],
        [297, 190],
        [409, 248],
      ]
    : [
        [156, 102],
        [77, 161],
        [145, 230],
        [91, 310],
      ];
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
        fontFamily="Segoe Print, Bradley Hand, Comic Sans MS, cursive"
        fontWeight="400"
        fontSize="12"
      >
        <text
          x="50%"
          y={wide ? 36 : 34}
          fontFamily="Segoe Serif Display, Georgia, serif"
          fontSize="20"
          letterSpacing="-1"
        >
          Balloon <tspan fontStyle="italic">ride</tspan>
        </text>
        {pageCaptions.map((caption, index) => (
          <text key={caption} x={positions[index][0]} y={positions[index][1]}>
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
        Compare the same balloon ride in six styles. Each page pairs a serif title with handwritten
        captions. Choose a style to copy its prompt. For a single illustration, see{" "}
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
            text={`${command} Compose one page prompt in ${selected.title} style. Title it “Balloon ride” with only “ride” italic. ${selected.scenes} Use these exact handwritten captions in order: ${pageCaptions.map((caption) => `“${caption}”`).join(", ")}. Keep the artwork itself text-free. No other words or numbers.`}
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
