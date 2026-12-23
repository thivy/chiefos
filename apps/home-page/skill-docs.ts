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
import { guideByTopic, styleExamples } from "./guide-content.ts";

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

// Navigation needs the titles, not the full text of every reference.
export function skillDocs(): Plugin {
  const skillsRoot = normalizePath(resolve(import.meta.dirname, "../../extension/skills"));
  return {
    name: "chiefos-skill-docs",
    async load(id) {
      const [path, query] = id.split("?");
      if (!path.endsWith(".md") || (query !== "guide" && query !== "guide-index")) return;
      const dir = basename(dirname(path)) === "references" ? dirname(dirname(path)) : dirname(path);
      if (dirname(dir) !== skillsRoot) return;
      const topic = basename(dir);
      const guide = guideByTopic.get(topic);
      if (!guide) this.error(`Missing guide introduction for ${topic}`);
      const example = (name: string) =>
        topic === "chief-os-image-prompt" ? styleExamples[name] : undefined;
      const title = (name: string, source: string) =>
        name === "SKILL.md"
          ? "Full skill instructions"
          : source.split("\n")[0].replace(/^# /, "").trim();

      if (query === "guide") {
        const name = basename(path);
        const source = await readFile(path, "utf8");
        const file = {
          name,
          title: title(name, source),
          source: topic === "chief-os-image-prompt" ? source : undefined,
          html: render(source, topic),
        };
        const style = example(name);
        if (!style) return `export default ${JSON.stringify(file)}`;

        // Import URLs, not image bytes, and only for this reference.
        const { images: descriptions, ...details } = style;
        const imports: string[] = [];
        const images = descriptions.map((description, index) => {
          const image = typeof description === "string" ? { alt: description } : description;
          const stem = basename(name, ".md") + (index ? `-${index + 1}` : "");
          for (const folder of ["wide", "thumbnails"]) {
            const path = `/src/assets/image-prompts/${folder}/${stem}.avif?url&no-inline`;
            imports.push(`import ${folder}${index} from ${JSON.stringify(path)};`);
          }
          return `{ src: wide${index}, thumbnail: thumbnails${index}, ...${JSON.stringify(image)} }`;
        });
        return `${imports.join("\n")}
          export default { ...${JSON.stringify(file)}, styleExample: {
            ...${JSON.stringify(details)}, images: [${images.join(",")}]
          } };`;
      }

      const refs = join(dir, "references");
      const names = existsSync(refs)
        ? (await readdir(refs)).filter((name) => name.endsWith(".md")).sort()
        : [];
      const files = await Promise.all(
        names.map(async (name) => {
          const file = join(refs, name);
          this.addWatchFile(normalizePath(file));
          const source = await readFile(file, "utf8");
          return { name, title: title(name, source), hasExample: !!example(name) };
        }),
      );
      files.unshift({ name: "SKILL.md", title: "Full skill instructions", hasExample: false });
      return `export default ${JSON.stringify({ ...guide, files })}`;
    },
  };
}
