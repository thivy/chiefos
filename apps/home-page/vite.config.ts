import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import { skillDocs } from "./skill-docs.ts";

// actions/configure-pages exposes the project-site prefix (for example "/chiefos").
const pagesBase = process.env.PAGES_BASE?.trim();

// https://vite.dev/config/
export default defineConfig({
  base: pagesBase ? `${pagesBase.replace(/\/+$/, "")}/` : "/",
  plugins: [
    skillDocs(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    svgr(),
  ],
  build: {
    rollupOptions: {
      input: ["index.html", "docs.html"],
    },
  },
});
