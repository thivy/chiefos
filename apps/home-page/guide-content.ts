import type { SkillId } from "./src/features/landing/skills-flow/reducer.ts";

export interface Guide {
  title: string;
  description: string;
  dependencies: { skill: SkillId; purpose: string }[];
  example: string;
}

const guides: Record<SkillId, Guide> = {
  schedule: {
    title: "Choose your briefing times",
    description:
      "Choose when ChiefOS prepares your morning brief and afternoon recap. Change the times in the example before you paste it. Stay in Cowork to review the permission requests.",
    dependencies: [
      { skill: "brief", purpose: "Runs at the times you choose." },
      { skill: "design", purpose: "Guides the wording of setup questions and reports." },
    ],
    example: "Schedule my daily briefings for 8 am and 4 pm in my local time zone.",
  },
  brief: {
    title: "Find out what needs you today",
    description:
      "Bring email, meetings and Teams messages together in one list. If you ask for replies, check Outlook Drafts. You decide what to send.",
    dependencies: [
      { skill: "image-prompt", purpose: "Writes an illustration prompt for each task." },
      { skill: "illustrated-page", purpose: "Arranges the tasks on one illustrated page." },
      { skill: "motion", purpose: "Sets the animations in the briefing app." },
      { skill: "design", purpose: "Guides the wording, colours and task cards." },
    ],
    example:
      "Give me my morning brief. Highlight decisions due today and draft replies to urgent requests for my review.",
  },
  "visual-minutes": {
    title: "See what a meeting changed",
    description:
      "Attach a transcript or name a meeting that has ended. You get an illustrated timeline and a list of actions, with names and dates where the meeting recorded them.",
    dependencies: [
      { skill: "image-prompt", purpose: "Writes a prompt for each key moment and action." },
      { skill: "illustrated-page", purpose: "Combines the timeline and actions on one page." },
      { skill: "design", purpose: "Guides the wording of the summary and captions." },
    ],
    example:
      "Turn my most recent meeting into one illustrated page. Show what we agreed, who owns each action and when it is due.",
  },
  powerpoint: {
    title: "Turn notes into slides",
    description:
      "Attach your notes or a document and tell Cowork who will see the presentation. You get an editable PowerPoint file.",
    dependencies: [
      { skill: "image-prompt", purpose: "Writes prompts when slides need illustrations." },
      { skill: "motion", purpose: "Sets slide transitions and animations." },
      { skill: "design", purpose: "Guides the colours and card styles." },
    ],
    example:
      "Turn the attached notes into a short team update. Start with progress, then cover open questions and finish with next steps.",
  },
  "image-prompt": {
    title: "Describe an illustration",
    description:
      "Choose a style and describe your subject. ChiefOS writes instructions for an image generator, not the picture itself.",
    dependencies: [
      { skill: "design", purpose: "Guides how ChiefOS explains the prompt and settings." },
    ],
    example:
      "Write an Everyday Doodle prompt for a sailor in a walnut shell boat with a yellow paper sail.",
  },
  "illustrated-page": {
    title: "Plan an illustrated page",
    description:
      "Arrange several scenes in one prompt for an image generator. Choose a style, set the reading order and supply the exact text, or ask for a page without text.",
    dependencies: [
      { skill: "image-prompt", purpose: "Provides the style and prompts for individual scenes." },
      { skill: "powerpoint", purpose: "Provides the typography rules for page text." },
      { skill: "design", purpose: "Guides how ChiefOS explains the page prompt and settings." },
    ],
    example:
      "Show a garden growing in three scenes from left to right in Mid-Century Storybook Gouache. Use the same red pot throughout. Caption the scenes “Plant the seed”, “Water the sprout” and “Pick the tomatoes”. No other text.",
  },
  motion: {
    title: "Choose how things move",
    description:
      "ChiefOS uses this skill automatically for slides and web pages. It guides how information appears without making movement essential to understanding it.",
    dependencies: [],
    example:
      "Suggest simple transitions for my PowerPoint slides so the main point is clear even with animations turned off.",
  },
  design: {
    title: "Keep the wording and look consistent",
    description:
      "This skill guides the language, colours and cards in ChiefOS. It usually works in the background. You can also ask for its writing rules when preparing a message.",
    dependencies: [],
    example:
      "Use the ChiefOS Voice rules to suggest how to make the attached update clearer. Put the decision first.",
  },
};

export const guideByTopic = new Map(
  Object.entries(guides).map(([id, guide]) => [`chief-os-${id}`, guide]),
);

export const styleExamples: Record<string, string> = {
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
  "natural-history-codex.md":
    "Paint a sailboat with a 10 cm amber seed pod for a hull, a twig mast and translucent teal and rose leaf sails. Point dotted lines to “Leaf sail”, “Twig mast” and “Pod hull”. Caption the four circular studies “Leaf veins (2×)”, “Pod section”, “Seed” and “Sprout”. Draw a “Hull scale” half the hull’s length with five equal divisions labelled “0” and “5 cm” at the ends. No other text.",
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
