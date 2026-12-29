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
      { skill: "voice", purpose: "Guides the wording of setup questions and reports." },
    ],
    example: "Schedule my daily briefings for 8 am and 4 pm in my local time zone.",
  },
  brief: {
    title: "Find out what needs you today",
    description:
      "Bring email, meetings and Teams messages together. The app and summary email use the same task colours. Mark tasks as done in the app, not in the email. If you ask for replies, review them in Outlook Drafts. You decide what to send.",
    dependencies: [
      { skill: "image-prompt", purpose: "Writes an illustration prompt for each task." },
      { skill: "illustrated-page", purpose: "Arranges the tasks on one illustrated page." },
      { skill: "motion", purpose: "Sets the animations in the briefing app." },
      { skill: "voice", purpose: "Guides the wording of summaries, tasks and drafts." },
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
      { skill: "voice", purpose: "Guides the wording of the summary and captions." },
    ],
    example:
      "Turn my most recent meeting into one illustrated page. Show what we agreed, who owns each action and when it is due.",
  },
  powerpoint: {
    title: "Turn notes into slides",
    description:
      "Attach your notes and name the audience. ChiefOS pairs serif titles with italic emphasis on a pale sage background. Comparisons use rounded white cards, while decision slides use softer corners and a blue next-step bar. Text and shapes stay editable. Decks without images skip the image rules.",
    dependencies: [
      { skill: "image-prompt", purpose: "Writes prompts when slides need illustrations." },
      {
        skill: "motion",
        purpose: "Uses the PowerPoint timings for slide transitions and animations.",
      },
      { skill: "voice", purpose: "Guides the wording of slides, speaker notes and alt text." },
    ],
    example:
      "Turn the attached notes into a short team update. Put the editable cover title on the left and a complete watercolour illustration on the right. Close with three rounded decision cards and one blue next-step bar. Use only the owners and dates in the notes.",
  },
  "image-prompt": {
    title: "Describe an illustration",
    description:
      "Describe your subject or start with a style shortcut. ChiefOS uses one style per prompt. The default, Doodle, pairs a realistic everyday object with a hand-drawn character. You get a prompt and settings for an image generator, not the image itself.",
    dependencies: [],
    example: "--bl --r 9:6 A vintage camera with a cutaway lens",
  },
  "illustrated-page": {
    title: "Plan an illustrated page",
    description:
      "Describe a sequence, task list or meeting recap in reading order. Give each item a visual detail, a title and a caption of at least four words, excluding the title. ChiefOS returns one prompt. Paste it into an image generator to create a single page with the drawings and all the text in the image.",
    dependencies: [],
    example:
      "Write one prompt for a single square image in Storybook style. Show a plum owl in a lime scarf taking a balloon ride. Stagger four drawings on one cream background. Add small sketches of leaves, an apple slice and bunting. Print these bold titles and regular captions in the image, each pair below its drawing in reading order: “Check the wind” / “Leaves flutter past the windsock.”; “Pack a picnic” / “The owl packs a red apple.”; “Lift off” / “The basket clears the grass.”; “Drift away” / “The balloon floats over rolling hills.”",
  },
  motion: {
    title: "Choose how things move",
    description:
      "Ask for PowerPoint or web motion. ChiefOS reads only the matching rules. In PowerPoint, slides fade in, then the title and cards rise automatically. Rows appear one at a time. The sequence takes about 2.5 seconds without clicks. Web pages use shorter timings and respect reduced motion.",
    dependencies: [],
    example:
      "Plan the automatic animations for a PowerPoint slide with a title, subtitle, three cards and a final summary. Show the start time of each card and its rows.",
  },
  voice: {
    title: "Make your message clear",
    description:
      "Voice puts the decision, request or risk first. It guides the writing in briefings, schedule setup, meeting minutes and presentations. You can also ask it to revise a message.",
    dependencies: [],
    example:
      "Rewrite the attached update. Put the decision first, then list who needs to do what and by when. Keep names and quotes unchanged.",
  },
};

export const guideByTopic = new Map(
  Object.entries(guides).map(([id, guide]) => [`chief-os-${id}`, guide]),
);

type Gallery<T> = [T, T, T, T, T, ...T[]];

export interface StoryScene {
  alt: string;
  story: string;
  prompt: string;
}

interface StyleExample {
  prompt: string;
  omitRatio?: boolean;
  note?: string;
  images: [] | Gallery<string> | Gallery<StoryScene>;
}

export const styleExamples: Record<string, StyleExample> = {
  "splash.md": {
    prompt:
      "Draw a little orange fox with brass goggles and a red scarf, and a blue and violet hot-air balloon with a golden crescent patch.",
    omitRatio: true,
    note: "Follow Pip’s search for rain. Choose a scene to copy its prompt. Scenes 3 and 5 tell the story without lettering.",
    images: [
      {
        alt: "“THE LAST SEED”. A fox lifts off above a dry valley. “SUN SEED” points to a seed under glass and “RAIN FLASK” to an empty bottle.",
        story:
          "The valley’s last sunflower seed has put out a tiny root. Pip has until sunset to find it a drink.",
        prompt:
          "Show the fox lifting off with an empty glass flask, looking back at the last sunflower seed under a glass dome on cracked earth. Title the burst “THE LAST SEED”. Label the seed “SUN SEED” and the bottle “RAIN FLASK”.",
      },
      {
        alt: "“CATCH THE RAIN”. Pip catches a shower in a “MIST NET”. The “FIRST DROP” falls into a hanging flask.",
        story:
          "The only cloud Pip can find is smaller than the basket. A butterfly net and a little patience coax a few drops into the flask.",
        prompt:
          "Show the fox leaning out of the basket to catch rain from a tiny cloud with a copper butterfly net. Hang a glass flask beneath it. Title the burst “CATCH THE RAIN”. Label the net “MIST NET” and the falling droplet “FIRST DROP”.",
      },
      {
        alt: "Pip leans from the basket and tips the last drops of water into a thirsty flying whale calf’s mouth.",
        story:
          "On the way home, Pip meets a sky whale too thirsty to sing for its family. Pip tips the flask until the very last drop falls.",
        prompt:
          "At sunset, show the fox leaning out of the basket to share the last drops of water with a thirsty blue whale calf floating in the clouds. Bring their faces close and catch the drops between them. No text.",
      },
      {
        alt: "“THE RAIN SONG”. “THE CALL” marks the calf’s song. Two whales labelled “RAIN POD” shower the valley as Pip waves.",
        story:
          "The calf finds its voice. Two great whales answer, and Pip guides them home. A whole valley drinks what one flask could never carry.",
        prompt:
          "Show the fox waving from the basket as a little flying whale sings. Two great blue whales follow, trailing rain over the parched valley. Title the burst “THE RAIN SONG”. Label the sound ripples “THE CALL” and the two large whales “RAIN POD”.",
      },
      {
        alt: "Pip and the blue whale calf touch noses on a giant sunflower high above a green valley. The empty balloon floats nearby.",
        story:
          "By summer the sunflower grows tall enough to reach the clouds. Now Pip can visit a friend without ever leaving the garden.",
        prompt:
          "Show the fox sitting on a giant sunflower above a green valley, touching noses with a smiling blue whale calf in the sky. Let the empty balloon drift nearby. Catch the sunlight in raindrops on the leaves. No text.",
      },
    ],
  },
  "macro.md": {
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
  "halftone.md": {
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
  "cobalt.md": {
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
  "sketch.md": {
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
  "doodle.md": {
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
  "glitch.md": {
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
  "storybook.md": {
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
  "codex.md": {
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
  "anime.md": {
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
  "prism.md": {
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
  "inventor.md": {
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
  "science.md": {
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
  "ink.md": {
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
  "deadpan.md": {
    prompt:
      "Draw a deadpan owl peering over the rim of a hot-air balloon basket rising from the bottom edge. Scratch fine white lines into the solid black envelope and give the owl round white eyes with pinprick pupils on flat yellow. No text.",
    images: [
      "A deadpan owl peers over a basket rim beneath a black balloon.",
      "A tiny owl stares from the basket of a large black balloon.",
      "Close-up of a bristly owl staring over a basket rim between two ropes.",
      "A white burner flame glows above an owl in a floating balloon basket.",
      "An owl peers from a landed basket beside its slumped black envelope.",
    ],
  },
  "flora.md": {
    prompt:
      "Grow a hot-air balloon and basket from dried flowers, moss and lichen, entering from the right towards empty pale grey. Shape the gores as seams of tiny buds and the envelope mouth as a plum-shadowed hollow, with a few petals drifting left.",
    images: [
      "A balloon of dried flowers enters from the right, shedding petals to the left.",
      "A flower balloon rises from a mound of blossoms.",
      "Close-up of a burner bouquet between a flowered envelope and basket.",
      "A small cream balloon floats beside a larger violet one.",
      "A tilted flower balloon trails dried stems and seed-pod sandbags in the wind.",
    ],
  },
  "collage.md": {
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
  "blueprint.md": {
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
  "dictionary.md": {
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
  "folk.md": {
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
