# Slide Images

Plan illustrations with the deck; generate during design. Use only `chief-os-image-prompt`. Never author, paraphrase, edit, batch or reuse prompts. Start each run fresh; don't reuse earlier images.

## Where to use one

- Required in L05 and L07 image regions; optional quiet motifs in L01, L02, L03, L22 only. Never L06: overlay text conflicts with detail; choose visual-led L05 instead.
- Never illustrate charts, tables, diagrams, data, logos, screenshots, real people/products/places, quotation portraits or evidence (use the user's file).
- Cover at most half the slides; one illustration per slide except galleries. Record why, e.g. `illustration of the bottleneck metaphor`.

## Style

Choose one listed style (default `Everyday Doodle`); name it in every call and final report, never describe it yourself. Crop each image with its own background into its region; don't blend or recolour.

## One call per image, in slide order

Pass:

- **Content:** one idea from the slide title and points; no added claims, numbers, names or facts.
- **Text whitelist:** empty; keep slide text editable and separate.
- **Style:** deck style name.
- **Exclusions:** all objects and characters from every earlier deck call.

## Generate and place

Set the output format in the image generator, not the prompt. Use the nearest common aspect ratio to the slide region, shared across each gallery.

Generate from the returned prompt; verify non-empty output. Retry generation once on failure, then switch to a text-led layout and report if still unsuccessful. Keep working images outside the output folder. Place unstretched. Alt text explains subject and purpose without repeating the title. No independent animation: enter with transition or fade per `chief-os-motion`.

## Check

Match call and image counts. Verify one style, distinct objects and characters, no text, placeholders, invented facts, overlay text or safe-area violations.
