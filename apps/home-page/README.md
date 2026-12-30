# ChiefOS home page

Run `bun run dev` for development or `bun run build` followed by `bun run preview` to inspect production requests.

## Styling

Use Tailwind utilities for both Home and Docs, including Markdown content. Keep `src/index.css` limited to Tailwind imports and theme configuration; do not add custom CSS rules or inline styles.

## Page loading

Home and Docs share the entry point, not their page content. Register each Docs topic with a module-level lazy import in [docs-page.tsx](src/docs-page.tsx). Keep navigation labels and icons available for search without importing the pages. Put data shared with Home in separate modules so article imports don't pull in landing sections.

The [skill plugin](skill-docs.ts) builds a small navigation index per skill and a separate module for each Markdown document. Opening a skill or reference loads its index, the selected document and the shared reader in parallel. All skills use the same file tree. Image Prompts shows its styles as a grid of portrait cards and retains raw Markdown for copying. Gallery assets belong to their respective image routes.

Keep each guide’s `dependencies` in [guide-content.ts](guide-content.ts) in sync with the skills it uses directly. Give each dependency a short purpose, or use an empty list for a standalone skill.

Give each image style a distinct one-word name. Docs derives its shortcut from the shortest unique prefix of at least two letters (e.g. `--bl` for Blueprint, `--cob` for Cobalt). Check for new prefix conflicts when adding a style. Add its copyable example to `styleExamples` in [guide-content.ts](guide-content.ts). For a prompt without preview artwork, set `images: []` to use the style's default ratio and omit the carousel.

For galleries, use the lowercase style name for the Markdown and portrait AVIF filenames (e.g. `doodle.md` and `src/assets/image-prompts/doodle.avif`). Provide at least five distinct 16:9 examples in `wide/` and matching 192 × 108 AVIFs in `thumbnails/`. Name the first pair `<style>.avif`, then `<style>-2.avif`, `<style>-3.avif` and so on. List their alt text in the same order in `styleExamples`. The carousel loads only the selected wide image and the small previews.

For a story gallery like Splash, supply `{ alt, story, prompt }` for every image instead of alt strings. Put recurring character details in the shared prompt. Docs appends the selected scene's prompt so each copy works on its own. Draw any titles and labels in the artwork itself.

Each [Illustrated Page example](src/illustrated-pages.tsx) uses one finished square AVIF in `src/assets/illustrated-pages/` for both the thumbnail and the full preview. Generate the entire page in one image, including the supporting sketches, bold titles and regular captions on a continuous background. Check the wording and order against the copyable prompt. Each caption needs at least four words, excluding the title. If the text is wrong, regenerate the page rather than adding text in HTML or SVG.

## UI state

Navigation uses a shared Zustand store. React defers displaying the requested URL while the next page loads, so the current page stays usable. For transient UI such as preview cards, copy feedback and the skills timeline, use [useScopedStore](src/use-scoped-store.ts) and subscribe with Zustand's `useStore`. Each instance starts fresh on mount. Keep DOM handles and timers in refs.

## React + TypeScript + Vite

Use Bun 1.5.0 or newer. Run `bun lint`, `bun fmt`, or `bun fmt --check` in this directory. [bunfig.toml](bunfig.toml) configures React lint rules and Tailwind class sorting.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
