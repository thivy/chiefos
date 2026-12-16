import { Card, CardContent, CardHeader } from "../../components/card";
import { ContentContainer } from "../../components/container";
import { SourceMetadata, SourceMetadataCode } from "../../components/source-metadata";
import { Text } from "../../components/text";
import { SkillsFlow } from "./skills-flow";

const IMAGE_STYLES = [
  {
    name: "Everyday Doodle",
    description: "Witty, hand-drawn scenes around an everyday object. The default.",
  },
  {
    name: "Scientific Editorial",
    description: "Precise specimen-plate illustration that explains a system or process.",
  },
  {
    name: "Prism Grain Silhouette",
    description: "Calm greyscale posters with one prism glow, about growth or courage.",
  },
  {
    name: "Spectrum Grain Collage",
    description: "Bold violet, orange, and lime collage about momentum or a launch.",
  },
  {
    name: "Blue-Glow Halftone Concept",
    description: "Two unlikely objects joined into one metaphor, with a single blue glow.",
  },
  {
    name: "Luminous Glitch Hologram",
    description: "One glowing glass subject on black, for technology and data.",
  },
  {
    name: "Whimsical Folk-Art Acrylic",
    description: "Rounded forms painted with dots and stripes against rolling hills.",
  },
  {
    name: "Bioluminescent Macro Organism",
    description: "A familiar shape grown from glowing tissue, seen up close.",
  },
  {
    name: "Mid-Century Storybook Gouache",
    description: "Playful, dry-brushed shapes clustered on cream paper.",
  },
  {
    name: "Nostalgic Anime Background Art",
    description: "Cel-shaded subjects in sunlit, hand-painted surroundings.",
  },
  {
    name: "Scratchy Ink with a Single Spot Colour",
    description: "Loose black ink on white, with one small detail in colour.",
  },
  {
    name: "Concept Artist Sketch Page",
    description: "Ink studies and watercolour variations on a single ivory page.",
  },
  {
    name: "Technical Blueprint Pen-and-Wash",
    description: "A single cutaway in fine black ink with selective colour washes.",
  },
  {
    name: "Retro-Futurist Inventor Sketch",
    description: "An everyday object reinvented in scratchy ink and bold marker.",
  },
];

const SUPPORTING_SKILLS = [
  {
    name: "/chief-os-motion",
    description:
      "One animation style for web pages and decks: the same few effects, timings, and easing. Everything still reads with motion off.",
  },
  {
    name: "/chief-os-design",
    description:
      "Keeps wording, colours and cards consistent across the briefing, email and slides.",
  },
];

function SkillLink({ command }: { command: string }) {
  return (
    <a href={`?topic=${command.slice(1)}`} className="underline underline-offset-4">
      <SourceMetadataCode>{command}</SourceMetadataCode>
    </a>
  );
}

function SkillsSection() {
  return (
    <ContentContainer>
      <section className="flex flex-col gap-8" aria-labelledby="skills-heading">
        <div className="space-y-4">
          <Text as="h1" id="skills-heading" variant="display-lg">
            Skills, one working rhythm
          </Text>
          <Text as="p" variant="lead">
            A skill is a job ChiefOS knows how to do. Select a command below to see an example
            and copy a prompt to use in Cowork.
          </Text>
        </div>
        <SkillsFlow />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card className="bg-card-sage">
            <CardHeader>
              <SourceMetadata>
                <SkillLink command="/chief-os-schedule" />
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Sets one recurring schedule with a morning run and an afternoon run in your local
                time zone: 7:00 AM and 4:00 PM by default, or 8 or 9 AM and 3 or 5 PM. Both continue
                in the same conversation, and running it again updates the times in place.
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card-lemon">
            <CardHeader>
              <SourceMetadata>
                <SkillLink command="/chief-os-brief" />
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Brings together Outlook, calendar, chat, and meeting recaps into a focused morning
                brief or afternoon recap. It updates your task list, drafts replies on request, builds
                the chiefos app and briefing image, and emails you a summary. You can also ask for
                one part on its own, such as &ldquo;triage my email&rdquo;.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-blush">
            <CardHeader>
              <SourceMetadata>
                <SkillLink command="/chief-os-powerpoint" />
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Turns notes, documents, or meeting content into an editable PowerPoint deck. It
                plans the story, gives every slide one clear message and a fitting layout, adds
                consistent motion and illustrations, and checks each slide by eye before it saves
                the file. Slides use the ChiefOS palette and card style.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-lilac">
            <CardHeader>
              <SourceMetadata>
                <SkillLink command="/chief-os-visual-minutes" />
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Turns one meeting into a single illustrated page: the key moments along its
                timeline, and the follow-up actions with their owners and due dates. Built only from
                that meeting&apos;s own recap, transcript, and chat.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-sky sm:col-span-2">
            <CardHeader>
              <SourceMetadata>
                <SkillLink command="/chief-os-image-prompt" />
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Composes a prompt in one of {IMAGE_STYLES.length} styles without generating the
                image. Everyday Doodle and Scientific Editorial support supplied text. The sketch page,
                blueprint and inventor styles label visible details. The other styles omit text.
              </div>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-3 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {IMAGE_STYLES.map((style) => (
                  <li
                    key={style.name}
                    className="flex flex-col text-[0.8125rem] leading-snug text-pretty"
                  >
                    <span className="font-[550]">{style.name}</span>
                    <span className="text-foreground/75">{style.description}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Text as="h2" id="supporting-skills-heading" variant="display-sm">
            Supporting skills
          </Text>
          <ul
            aria-labelledby="supporting-skills-heading"
            className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2"
          >
            {SUPPORTING_SKILLS.map((skill) => (
              <li key={skill.name} className="flex flex-col gap-1.5">
                <SourceMetadata>
                  <SkillLink command={skill.name} />
                </SourceMetadata>
                <p className="text-sm text-pretty text-foreground/75">{skill.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ContentContainer>
  );
}

export { SkillsSection };
