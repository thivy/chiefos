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
      "Attach your notes or a document and tell Cowork who will see the presentation. On illustrated slides, ChiefOS keeps the whole subject in view and leaves clear space for editable text and other slide elements.",
    dependencies: [
      { skill: "image-prompt", purpose: "Writes prompts when slides need illustrations." },
      { skill: "motion", purpose: "Sets slide transitions and animations." },
      { skill: "design", purpose: "Guides the colours and card styles." },
    ],
    example:
      "Turn the attached notes into a short team update. Start with progress, then cover open questions and finish with next steps. On the cover, place the illustration below the editable title on a solid background.",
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
      "Describe a sequence, task list or meeting recap in reading order. Give each item a visual detail, a title and a caption of at least four words, excluding the title. ChiefOS returns one prompt. Paste it into an image generator to create a single page with the drawings and all the text in the image.",
    dependencies: [],
    example:
      "Write one prompt for a single square image of a plum owl in a lime scarf taking a balloon ride in Mid-Century Storybook Gouache. Stagger four drawings on one cream background. Add small sketches of leaves, an apple slice and bunting. Print these bold titles and regular captions in the image, each pair below its drawing in reading order: “Check the wind” / “Leaves flutter past the windsock.”; “Pack a picnic” / “The owl packs a red apple.”; “Lift off” / “The basket clears the grass.”; “Drift away” / “The balloon floats over rolling hills.”",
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

interface StyleExample {
  prompt: string;
  note?: string;
  images: [string, string, string, string, string, ...string[]];
}

export const styleExamples: Record<string, StyleExample> = {
  "bioluminescent-macro-organism.md": {
    prompt:
      "Grow a hot-air balloon from translucent marine tissue. Fan blue fibres through the ruffled teal envelope and suspend a glowing coral-orange basket of pearls from fine tendrils. Let smaller forms fade into the midnight-blue water. No text.",
    images: [
      "A round blue balloon with a glowing basket of orange pearls.",
      "A fluted shell curls into a balloon above a cluster of pearls.",
      "A jellyfish balloon trails blue filaments through the water.",
      "A globe of luminous tendrils floats over a reef.",
      "A balloon of translucent leaves rises through bubbles.",
    ],
  },
  "blue-glow-halftone.md": {
    prompt:
      "Turn a vintage camera into the basket of a striped hot-air balloon. Suspend it on taut cables with the lens facing us. Use black-and-white photo cutouts with one cobalt glow behind the camera on pale dot-grid paper. No text.",
    images: [
      "A striped balloon suspends a camera in a blue halo.",
      "A twin-lens camera hangs at an angle beneath broad stripes.",
      "A balloon with narrow horizontal stripes carries a long-lens camera.",
      "An ornate balloon lifts a bellows camera above the clouds.",
      "A spiral balloon carries an instant camera with a blue shadow.",
    ],
  },
  "cobalt-ballpoint-engraving.md": {
    prompt:
      "Draw a huge striped hot-air balloon rising between banks of curling clouds. Wrap fine cobalt lines around the silk panels and leave the cloud rims bare cream. Reserve coral red for one tiny pennant streaming from the wicker basket. No text.",
    images: [
      "A striped balloon trails a coral pennant as sunlight breaks through a towering bank of clouds.",
      "A round balloon in a diamond rope net drifts beside a towering cloud.",
      "A spiral-striped balloon floats past a cloud curling like a breaking wave.",
      "Seen from below, the balloon’s ribs fan out above its wicker basket.",
      "A dark balloon with a scalloped band rises above layers of mist.",
      "A striped balloon rises between two banks of clouds, a coral pennant trailing from its basket.",
    ],
  },
  "concept-artist-sketch-page.md": {
    prompt:
      "Sketch one lime and sky-blue hot-air balloon with teal patches, orange pennants and a tiny pilot in a wicker basket. Hand-letter only “Envelope” and “Basket”, each with an arrow to the matching part.",
    note: "Variations are optional. For the extra sketches in the last example, add: “Include a top view, a smaller balloon study and a close-up of the wicker basket.”",
    images: [
      "A single patchwork balloon with arrows labelling the envelope and basket.",
      "Orange pennants stream from a round balloon above a hilltop village.",
      "A pear-shaped balloon flies past a cliffside castle.",
      "A spiral balloon tilts in the wind beside a sketch of the basket.",
      "A scalloped balloon with a rope net and studies of its frame.",
      "The same patchwork balloon with a top view, a smaller study and a close-up of the basket.",
    ],
  },
  "everyday-doodle.md": {
    prompt:
      "Turn a real orange with a green leaf into a hot-air balloon. Draw a tiny pilot in a teal shirt in an ink basket beneath the fruit, holding a cord with one hand and waving with the other. Add two little ink clouds. No text.",
    images: [
      "A tiny pilot waves from a basket under a fresh orange.",
      "A pilot in flying goggles swings beneath a broad orange with two leaves.",
      "A curly-haired pilot in glasses waves under a tall orange.",
      "A pilot with braids swings from a net wrapped around an orange.",
      "A pilot with a moustache flies a little orange with a long leafy stem.",
    ],
  },
  "luminous-glitch-hologram.md": {
    prompt:
      "Suspend a fluted glass hot-air balloon above a glossy black surface. Light it from within with a violet glow and let the left edges of the envelope and basket dissolve into drifting square pixels. Keep the reflection faint. No text.",
    images: [
      "A violet glass balloon dissolves into scattered pixels.",
      "A crystal balloon trails a spray of purple squares over its reflection.",
      "A spiral glass balloon leaves a bright horizontal trail of pixels.",
      "A view up into a fluted balloon with a crystal basket.",
      "A distant pointed balloon casts a violet reflection on rippling water.",
    ],
  },
  "mid-century-storybook-gouache.md": {
    prompt:
      "Show a wide-eyed plum owl in a lime scarf peeking out of a mustard basket beneath a sky-blue and tangerine striped hot-air balloon. Add a few teal crayon clouds and leave wide cream margins. No text.",
    images: [
      "A plum owl in a lime scarf peers from a striped balloon.",
      "An owl with pointed ears rides a wide balloon with its scarf flying.",
      "An owl looks down over the basket of a tall striped balloon.",
      "An owl in glasses flies a spiral balloon above teal pines.",
      "An owl under a garland of flags meets a little blue bird.",
    ],
  },
  "natural-history-codex.md": {
    prompt:
      "Paint a hot-air balloon made from a Chinese lantern husk with translucent amber, rose and teal veins. Hang an acorn cap basket from curling tendrils. Show a vein detail, a halved berry, a seed and a sprout in four circles captioned “Veins”, “Berry”, “Seed” and “Sprout”. No other text.",
    images: [
      "A lantern husk balloon between studies of its veins, berry, seed and sprout.",
      "A tall amber husk carries an acorn over a lakeside village.",
      "Curling stems surround a broad teal husk above a mountain lake.",
      "A slender rose husk trails leaves above a village.",
      "An open orange husk reveals a berry inside the balloon.",
    ],
  },
  "nostalgic-anime-background-art.md": {
    prompt:
      "Look down through sunlit leaves at a weathered hot-air balloon striped in brick red, cream and cobalt. Float it above the tiled roofs of a hillside village. Follow a stone path towards a winding river in the green valley below. No text.",
    images: [
      "A striped balloon floats above a stone path through a hillside village.",
      "A balloon passes over a stone bridge below snowy peaks.",
      "Willow branches frame a distant balloon above a sunlit river bend.",
      "A view down onto the striped crown of a balloon above a green valley.",
      "A small balloon drifts past a flower-covered balcony in golden light.",
    ],
  },
  "prism-grain-silhouette.md": {
    prompt:
      "Place a tiny faceless figure in a dark coat on a lavender plinth, looking up at a huge white paper hot-air balloon floating overhead. Refract a single rainbow across the folded paper panels. Keep the scene quiet and airy. No text.",
    images: [
      "A figure looks straight up at a folded paper balloon crossed by a rainbow.",
      "A figure on a long platform faces a faceted balloon glowing with colour.",
      "A figure sits on a column opposite a pleated balloon.",
      "A figure on steps stands beneath a huge prismatic balloon.",
      "A figure on a floating triangle watches a spiral balloon trail a rainbow.",
    ],
  },
  "retro-futurist-inventor-sketch.md": {
    prompt:
      "Design an orange and olive striped hot-air balloon with a petrol blue scooter for a gondola. Add a rear propeller and sprung landing wheels. Trace the motion in pencil arcs. Handwrite only “Propeller” and “Spring”, pointing to the propeller and front suspension.",
    images: [
      "A balloon supports a blue scooter with a rear propeller and sprung wheels.",
      "Side view of a round balloon lifting a scooter above trees.",
      "A scooter approaches beneath a balloon with horizontal stripes.",
      "A long striped airship carries a scooter above a town.",
      "Close-up of a flying scooter with a large wooden propeller.",
    ],
  },
  "scientific-editorial.md": {
    prompt:
      "Form a hot-air balloon from a globe of dandelion seeds with a tiny woven basket below. Show seeds drifting to the left and connect the globe to a circular magnified view of a single seed on the right. Use ink and watercolour on ivory paper. No text.",
    images: [
      "A dandelion balloon sheds seeds beside a magnified seed.",
      "A dense globe of seeds carries a basket over rolling hills.",
      "Wind strips seeds from one side of a tilted dandelion balloon.",
      "A small dandelion balloon floats over a mountain lake.",
      "Close-up of a dandelion globe and its suspended wicker basket.",
    ],
  },
  "scratchy-ink-single-spot-colour.md": {
    prompt:
      "Draw a little mouse peering out of the basket of a striped hot-air balloon. Use loose black pen strokes on white paper. Colour only the mouse’s long scarf bubblegum pink and let it stream to the right. No text.",
    images: [
      "A mouse in a striped balloon wears a pink scarf that streams to the right.",
      "A mouse rides a broad striped balloon between little clouds.",
      "Birds fly past a mouse in a tall balloon with scalloped trim.",
      "A mouse in glasses flies a balloon with twisting stripes.",
      "A mouse waves beneath a large netted balloon as its pink scarf billows.",
    ],
  },
  "spectrum-grain-collage.md": {
    prompt:
      "Float a monochrome striped hot-air balloon above cutouts of snowy peaks and a cloud. Set a grainy violet disc and a smaller orange sun behind the balloon. Add one thin black orbit and a few lime pixels on cream paper. No text.",
    images: [
      "A striped balloon floats over a snowy summit against a violet disc.",
      "A balloon rises over jagged peaks against bold vertical stripes.",
      "A tiny balloon drifts between two high peaks under an orange sun.",
      "A tilted balloon fills the sky above a diagonal mountain ridge.",
      "A balloon floats above an orange sun rising behind a volcano.",
    ],
  },
  "technical-blueprint-pen-and-wash.md": {
    prompt:
      "Draw a hot-air balloon with a cutaway exposing the load tapes and seams inside the envelope. Wash selected panels in cobalt and add a mustard band near the opening. Use thin leaders to label only “ENVELOPE” and “BURNER”. Omit dimensions.",
    images: [
      "A cutaway of a balloon with labels for the envelope and burner.",
      "A wedge cut from the right side reveals the seams inside the balloon.",
      "A view up past twin burners into the open envelope.",
      "A tilted balloon with a cutaway on the left and a swinging gondola.",
      "Close-up of a burner and load tapes above the basket rim.",
    ],
  },
  "two-ink-picture-dictionary.md": {
    prompt:
      "Draw a hot-air balloon festival in deep green and apricot. Give these six entries five small illustrated details each. Use these exact titles and captions: Pilot — A fox adjusts its goggles. Balloon — A striped balloon lifts a wicker basket. Tickets — A bird sells tickets from a booth. Picnic — A checked cloth covers the basket. Wind — A rabbit holds up a windsock. Camera — A flash bulb lights up the camera.",
    images: [
      "A fox pilot, a striped hot-air balloon, a ticket booth, a picnic basket, a windsock and a camera.",
      "A pear airship, a winged teacup and a flying whale at a harbour in the clouds.",
      "An owl sells lanterns, a dormouse pours tea and a moth mends a star at a woodland market.",
      "Spare socks become a dragon, a hammock, a planter, a shell, a rocket and a nest.",
      "An octopus plays the keys and a seahorse blows a conch as a ray conducts an underwater orchestra.",
    ],
  },
  "whimsical-folk-art-acrylic.md": {
    prompt:
      "Paint a vermilion hot-air balloon with a golden basket above a tiny village in rolling mint and purple hills. Wrap the balloon in lemon dots, colourful teardrops, chevrons and white swirls. Add scalloped cream clouds in a turquoise sky. No text.",
    images: [
      "A red balloon with colourful teardrops flies over a village in purple hills.",
      "A balloon with bold chevrons passes a yellow bell tower.",
      "A tall dotted balloon follows a river through a village framed by flowers.",
      "A red balloon painted with swirls flies over windmills and sunflowers.",
      "A patterned balloon floats above glowing domes under a crescent moon.",
    ],
  },
};
