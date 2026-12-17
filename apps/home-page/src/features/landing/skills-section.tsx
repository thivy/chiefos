import { SkillsFlow } from "./skills-flow";
import { ENTRY_IDS, HELPER_IDS, SKILLS } from "./skills-flow/skills";
import type { SkillId } from "./skills-flow/reducer";

const jobs: Record<SkillId, string> = {
  schedule: "Choose when to receive your morning brief and afternoon recap.",
  brief: "Check priorities, update tasks and ask for draft replies.",
  "visual-minutes": "See decisions and next steps from a single meeting.",
  powerpoint: "Turn notes or a document into editable slides.",
  "image-prompt": "Compare illustration styles and copy instructions for an image generator.",
  "illustrated-page": "Arrange related illustrations and captions in one page prompt.",
  design: "Keep the language, colours and cards consistent.",
  motion: "Make slide transitions and app effects easy to follow.",
};

function SkillList({ ids }: { ids: readonly SkillId[] }) {
  return (
    <div className="divide-y divide-foreground/10">
      {ids.map((id) => {
        const { Icon, command, name } = SKILLS[id];
        return (
          <a
            className="group flex items-start gap-4 py-4"
            key={id}
            href={`?topic=${command.slice(1)}`}
          >
            <Icon className="mt-1 size-5 shrink-0" aria-hidden="true" />
            <div className="grow">
              <strong className="group-hover:underline">
                {id === "image-prompt" ? "Image prompts" : name}
              </strong>
              <p className="text-foreground/70">{jobs[id]}</p>
            </div>
            <span aria-hidden="true">&rarr;</span>
          </a>
        );
      })}
    </div>
  );
}

export default function SkillsSection() {
  return (
    <>
      <h1 id="skills-heading">Skills, one working rhythm</h1>
      <p>
        A skill is a job ChiefOS knows how to do. Choose one to see how it works and copy a prompt
        into Cowork.
      </p>
      <h2 id="start">Jobs you can start</h2>
      <SkillList ids={ENTRY_IDS} />
      <h2 id="supporting-skills-heading">Supporting skills</h2>
      <p>ChiefOS brings these in when needed. You don’t have to run them separately.</p>
      <SkillList ids={HELPER_IDS} />
      <div className="docs-demo rounded-[0.875rem] bg-background p-[clamp(0.5rem,2vw,1.25rem)] leading-normal text-foreground">
        <SkillsFlow />
      </div>
    </>
  );
}
