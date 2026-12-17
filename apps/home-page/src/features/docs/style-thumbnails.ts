// Only the image-prompt gallery needs these URLs. The images themselves load on scroll.
const assets = import.meta.glob<string>("../../assets/image-prompts/*.avif", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

export const thumbnails = Object.fromEntries(
  Object.entries(assets).map(([path, url]) => [
    path.slice(path.lastIndexOf("/") + 1).replace(/\.avif$/, ".md"),
    url,
  ]),
);
