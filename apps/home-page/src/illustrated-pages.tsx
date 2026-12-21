import doodle from "./assets/illustrated-pages/everyday-doodle.avif";
import storybook from "./assets/illustrated-pages/mid-century-storybook-gouache.avif";
import anime from "./assets/illustrated-pages/nostalgic-anime-background-art.avif";
import inventor from "./assets/illustrated-pages/retro-futurist-inventor-sketch.avif";
import collage from "./assets/illustrated-pages/spectrum-grain-collage.avif";
import blueprint from "./assets/illustrated-pages/technical-blueprint-pen-and-wash.avif";
import { CopyBlock } from "./components/copy-block";
import { CircleCheckIcon } from "./components/icons";
import { SKILLS } from "./features/landing/skills-flow/skills";

const pageExamples = [
  {
    id: "everyday-doodle",
    title: "Everyday Doodle",
    subject: "Morning tasks",
    image: doodle,
    alt: "A tiny ink figure opens an envelope, pins a calendar, clips papers and ticks off a task with an oversized pencil.",
    scenes:
      "On white paper, draw a tiny ink figure in a teal shirt working with real stationery: a yellow envelope, a red pin and calendar, a blue binder clip and a giant pencil. Tuck a paper plane, clock, paper clip and pencil shaving into the gaps.",
    items: [
      ["Open the mail", "Pull the letter from the envelope."],
      ["Save the date", "Pin the meeting on the calendar."],
      ["Sort the papers", "Clip the reports into one stack."],
      ["Mark it done", "Tick off the last task."],
    ],
  },
  {
    id: "mid-century-storybook-gouache",
    title: "Mid-Century Storybook Gouache",
    subject: "Balloon ride",
    image: storybook,
    alt: "A plum owl checks the wind, packs an apple and floats over teal hills in a striped balloon.",
    scenes:
      "On cream paper, follow a plum owl in a lime scarf from a striped windsock to a yellow picnic basket, then into a tangerine and sky-blue balloon above teal hills. Sketch leaves on the breeze, an apple slice and tiny triangles of bunting.",
    items: [
      ["Check the wind", "Leaves flutter past the windsock."],
      ["Pack a picnic", "The owl packs a red apple."],
      ["Lift off", "The basket clears the grass."],
      ["Drift away", "The balloon floats over rolling hills."],
    ],
  },
  {
    id: "nostalgic-anime-background-art",
    title: "Nostalgic Anime Background Art",
    subject: "The coast by rail",
    image: anime,
    alt: "A coastal journey from a flower-covered station across a stone viaduct, down garden steps and out to a lighthouse.",
    scenes:
      "On warm off-white paper, paint a red and cream train arriving at a sunny platform and crossing a stone bridge. Follow hydrangea-lined steps down to a lighthouse at sunset. Nest small sketches of flowers, petals and gulls between the scenes.",
    items: [
      ["At the station", "The train pulls into the sunshine."],
      ["Across the bay", "Waves break beneath the stone arches."],
      ["Down the steps", "Hydrangeas frame a blue gate."],
      ["Last light", "The lighthouse glows at sunset."],
    ],
  },
  {
    id: "retro-futurist-inventor-sketch",
    title: "Retro-Futurist Inventor Sketch",
    subject: "Greenhouse on wheels",
    image: inventor,
    alt: "An orange cart gains a hinged glass dome and a watering arm as a seedling grows into a fruiting tomato plant.",
    scenes:
      "On ivory paper, develop an orange garden cart from a sprung seed tray into a mobile greenhouse. Show the glass lid opening, a jointed watering arm tipping and ripe tomatoes under the dome. Sketch the spring, hinge, spout and leaf beside their parts.",
    items: [
      ["Soft suspension", "Springs cushion the young seedling."],
      ["Hinged dome", "The lid opens for fresh air."],
      ["Watering arm", "A pivot tips the watering can."],
      ["Rolling harvest", "Ripe tomatoes travel under glass."],
    ],
  },
  {
    id: "spectrum-grain-collage",
    title: "Spectrum Grain Collage",
    subject: "Festival planning recap",
    image: collage,
    alt: "A stage, microphone, megaphone and ticket punch illustrate the festival team's decisions and next steps.",
    scenes:
      "Recap a festival planning meeting on cream paper. Layer grainy cutouts of an outdoor stage, a chrome microphone, a megaphone and a ticket punch over violet and orange shapes. Tuck a cable, stars and paper dots into the gaps.",
    items: [
      ["Venue confirmed", "We booked the outdoor stage."],
      ["Lineup agreed", "The headline act is confirmed."],
      ["Publicity", "Mira will announce the lineup."],
      ["Box office", "Ticket sales open on Friday."],
    ],
  },
  {
    id: "technical-blueprint-pen-and-wash",
    title: "Technical Blueprint Pen-and-Wash",
    subject: "Inside a film camera",
    image: blueprint,
    alt: "Pen-and-wash studies show the lens, aperture, shutter and film inside a mechanical camera.",
    scenes:
      "On white drafting paper, show how light reaches the film in a mechanical camera. Draw a lens cutaway, iris blades, shutter curtains and the open camera back. Add cobalt and tomato-red washes. Nest studies of a glass element, blade, spring and film loop beside the matching parts.",
    items: [
      ["Lens", "Glass elements focus the light."],
      ["Aperture", "Overlapping blades control the opening."],
      ["Shutter", "Moving curtains expose the film."],
      ["Film", "The emulsion records the image."],
    ],
  },
] as const;

export default function IllustratedPages({ style }: { style: string | null }) {
  const selected = pageExamples.find(({ id }) => id === style);
  const { command } = SKILLS["illustrated-page"];
  return (
    <section>
      <h2 id="illustrated-pages">Illustrated Page examples</h2>
      <p>
        Choose a page to see the finished image and copy the request that describes it. The
        drawings, titles and captions are all part of the image. For a single illustration, see{" "}
        <a href="?topic=chief-os-image-prompt#instructions">Image prompts</a>.
      </p>
      <nav className="mt-5 grid gap-3 sm:grid-cols-2" aria-label="Illustrated Page examples">
        {pageExamples.map((example) => (
          <a
            key={example.id}
            className="relative flex flex-col overflow-hidden rounded-xl border border-foreground/10 bg-card text-sm leading-[1.4] font-medium text-foreground hover:border-foreground/70 aria-[current]:border-foreground aria-[current]:bg-card-sage"
            href={`?topic=${command.slice(1)}&style=${example.id}#page-example`}
            aria-current={selected?.id === example.id ? "page" : undefined}
          >
            <img
              src={example.image}
              alt=""
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
            <span className="border-t border-foreground/10 p-3">
              {selected?.id === example.id && (
                <CircleCheckIcon aria-hidden="true" className="mr-1 inline size-4" />
              )}
              {example.subject}
              <span className="mt-1 block text-xs font-normal text-foreground/70">
                {example.title}
              </span>
            </span>
          </a>
        ))}
      </nav>
      {selected && (
        <div key={selected.id} className="mt-6">
          <CopyBlock
            heading={{ id: "page-example", title: selected.subject }}
            text={`${command} Write one self-contained prompt for a single square image in ${selected.title} style. ${selected.scenes} Stagger the four drawings in two rows, reading left to right, then down. Keep every drawing fully visible on one continuous background. Print the text directly in the image using one medium-sized font. Under each drawing, set its title in bold and its caption in regular weight on the next line. Include only these pairs, in order, without quotation marks or separators:\n${selected.items.map(([heading, caption]) => `“${heading}” / “${caption}”`).join("\n")}`}
          />
          <a
            href="#skill-content"
            className="mt-3 inline-block text-sm underline underline-offset-4"
          >
            Read the page instructions
          </a>
          <img
            src={selected.image}
            alt={selected.alt}
            width={1254}
            height={1254}
            loading="lazy"
            decoding="async"
            className="mt-4 h-auto w-full rounded-[0.875rem] ring-1 ring-foreground/10"
          />
        </div>
      )}
    </section>
  );
}
