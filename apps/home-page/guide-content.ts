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
      "Write an Everyday Doodle prompt for a tiny pilot riding a hot-air balloon made from a real orange.",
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
      "Show a balloon ride in four scenes in Mid-Century Storybook Gouache. Follow the same plum owl in a lime scarf throughout. Caption the scenes “Check the wind”, “Pack a picnic”, “Lift off” and “Fly over hills”. No other text.",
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
    "Grow a hot-air balloon from translucent marine tissue. Fan blue fibres through the ruffled teal envelope and suspend a glowing coral-orange basket of pearls from fine tendrils. Let smaller forms fade into the midnight-blue water. No text.",
  "blue-glow-halftone.md":
    "Turn a vintage camera into the basket of a striped hot-air balloon. Suspend it on taut cables with the lens facing us. Use black-and-white photo cutouts with one cobalt glow behind the camera on pale dot-grid paper. No text.",
  "concept-artist-sketch-page.md":
    "Sketch a lime and sky-blue hot-air balloon with teal patches and orange pennants. Add a top view, a smaller balloon study and a close-up of the wicker basket. Hand-letter only “Envelope” and “Basket”, each with an arrow to the matching part.",
  "everyday-doodle.md":
    "Turn a real orange with a green leaf into a hot-air balloon. Draw a tiny pilot in a teal shirt in an ink basket beneath the fruit, holding a cord with one hand and waving with the other. Add two little ink clouds. No text.",
  "luminous-glitch-hologram.md":
    "Suspend a fluted glass hot-air balloon above a glossy black surface. Light it from within with a violet glow and let the left edges of the envelope and basket dissolve into drifting square pixels. Keep the reflection faint. No text.",
  "mid-century-storybook-gouache.md":
    "Show a wide-eyed plum owl in a lime scarf peeking out of a mustard basket beneath a sky-blue and tangerine striped hot-air balloon. Add a few teal crayon clouds and leave wide cream margins. No text.",
  "natural-history-codex.md":
    "Paint a hot-air balloon made from a Chinese lantern husk with translucent amber, rose and teal veins. Hang an acorn cap basket from curling tendrils. Show a vein detail, a halved berry, a seed and a sprout in four circles captioned “Veins”, “Berry”, “Seed” and “Sprout”. No other text.",
  "nostalgic-anime-background-art.md":
    "Look down through sunlit leaves at a weathered hot-air balloon striped in brick red, cream and cobalt. Float it above the tiled roofs of a hillside village. Follow a stone path towards a winding river in the green valley below. No text.",
  "prism-grain-silhouette.md":
    "Place a tiny faceless figure in a dark coat on a lavender plinth, looking up at a huge white paper hot-air balloon floating overhead. Refract a single rainbow across the folded paper panels. Keep the scene quiet and airy. No text.",
  "retro-futurist-inventor-sketch.md":
    "Design an orange and olive striped hot-air balloon with a petrol blue scooter for a gondola. Add a rear propeller and sprung landing wheels. Trace the motion in pencil arcs. Handwrite only “Propeller” and “Spring”, pointing to the propeller and front suspension.",
  "scientific-editorial.md":
    "Form a hot-air balloon from a globe of dandelion seeds with a tiny woven basket below. Show seeds drifting to the left and connect the globe to a circular magnified view of a single seed on the right. Use ink and watercolour on ivory paper. No text.",
  "scratchy-ink-single-spot-colour.md":
    "Draw a little mouse peering out of the basket of a striped hot-air balloon. Use loose black pen strokes on white paper. Colour only the mouse’s long scarf bubblegum pink and let it stream to the right. No text.",
  "spectrum-grain-collage.md":
    "Float a monochrome striped hot-air balloon above cutouts of snowy peaks and a cloud. Set a grainy violet disc and a smaller orange sun behind the balloon. Add one thin black orbit and a few lime pixels on cream paper. No text.",
  "technical-blueprint-pen-and-wash.md":
    "Draw a hot-air balloon with a cutaway exposing the load tapes and seams inside the envelope. Wash selected panels in cobalt and add a mustard band near the opening. Use thin leaders to label only “ENVELOPE” and “BURNER”. Omit dimensions.",
  "whimsical-folk-art-acrylic.md":
    "Paint a vermilion hot-air balloon with a golden basket above a tiny village in rolling mint and purple hills. Wrap the balloon in lemon dots, colourful teardrops, chevrons and white swirls. Add scalloped cream clouds in a turquoise sky. No text.",
};
