# ChiefOS home page

Run `bun run dev` for development or `bun run build` followed by `bun run preview` to inspect production requests.

## Styling

Use Tailwind utilities for both Home and Docs, including Markdown content. Keep `src/index.css` limited to Tailwind imports and theme configuration; do not add custom CSS rules or inline styles.

## Page loading

Home and Docs share the entry point, not their page content. Register each Docs topic with a module-level lazy import in [docs-page.tsx](src/docs-page.tsx). Keep navigation labels and icons available for search without importing the pages. Put data shared with Home in separate modules so article imports don't pull in landing sections.

The [skill plugin](skill-docs.ts) builds a small navigation index per skill and a separate module for each Markdown document. Opening a skill or reference loads its index, the selected document and the shared reader in parallel. All skills use the same file tree. Image Prompts adds inline thumbnails and retains raw Markdown for copying. Gallery assets belong to their respective image routes.

Keep each guide’s `dependencies` in [guide-content.ts](guide-content.ts) in sync with the skills it uses directly. Give each dependency a short purpose, or use an empty list for a standalone skill.

For each image style, match the Markdown filename with a portrait AVIF thumbnail in `src/assets/image-prompts/` and a 1440 × 810 AVIF in `src/assets/image-prompts/wide/`. Only the selected style loads its wide example.

Illustrated Page pairs each portrait in `src/assets/illustrated-pages/` with a 1440 × 810 example in its `wide/` folder. Keep the artwork text-free: [illustrated-pages.tsx](src/illustrated-pages.tsx) places the title and captions over both formats.

## UI state

Navigation uses a shared Zustand store. React defers displaying the requested URL while the next page loads, so the current page stays usable. For transient UI such as preview cards, copy feedback and the skills timeline, use [useScopedStore](src/use-scoped-store.ts) and subscribe with Zustand's `useStore`. Each instance starts fresh on mount. Keep DOM handles and timers in refs.

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
