import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown, { defaultUrlTransform } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { normalizePath, type Plugin } from "vite";

function render(source: string, topic: string) {
  return renderToStaticMarkup(
    createElement(
      Markdown,
      {
        remarkPlugins: [remarkFrontmatter, remarkGfm],
        rehypePlugins: [rehypeSlug],
        urlTransform(href) {
          const [path, anchor] = href.split("#");
          if (!path.endsWith(".md") || path.includes(":")) return defaultUrlTransform(href);
          const params = new URLSearchParams({ topic });
          if (basename(path) !== "SKILL.md") params.set("reference", basename(path));
          return `?${params}#${anchor || "skill-content"}`;
        },
      },
      source,
    ),
  );
}

// One lazy module per skill. Keep its exact Markdown for copying alongside the rendered view.
export function skillDocs(): Plugin {
  const skillsRoot = normalizePath(resolve(import.meta.dirname, "../../extension/skills"));
  return {
    name: "chiefos-skill-docs",
    async load(id) {
      if (!id.endsWith("/SKILL.md?guide") || dirname(dirname(id)) !== skillsRoot) return;
      const dir = dirname(id);
      const refs = join(dir, "references");
      const paths = ["SKILL.md"];
      if (existsSync(refs)) {
        const names = (await readdir(refs)).filter((name) => name.endsWith(".md")).sort();
        paths.push(...names.map((name) => join("references", name)));
      }
      const files = await Promise.all(
        paths.map(async (path) => {
          const file = join(dir, path);
          this.addWatchFile(normalizePath(file));
          const source = await readFile(file, "utf8");
          const name = basename(file);
          const title =
            name === "SKILL.md"
              ? "Full skill instructions"
              : source.split("\n")[0].replace(/^# /, "").trim();
          return { name, title, source, html: render(source, basename(dir)) };
        }),
      );
      return `export default ${JSON.stringify(files)}`;
    },
  };
}
