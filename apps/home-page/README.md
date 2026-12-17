# ChiefOS home page

Run `bun run dev` for development or `bun run build` followed by `bun run preview` to inspect production requests.

## Page loading

Home and Docs share the entry point, not their page content. Register each Docs topic with a module-level lazy import in [docs-page.tsx](src/docs-page.tsx). Keep navigation labels and icons available for search without importing the pages. Put data shared with Home in separate modules so article imports don't pull in landing sections.

The [skill plugin](skill-docs.ts) builds a small navigation index per skill and a separate module for each Markdown document. Opening a skill or reference loads its index, the selected document and the shared reader in parallel. The original Markdown is retained for copying. Gallery assets belong to their respective image routes.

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
