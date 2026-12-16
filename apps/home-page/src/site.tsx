import { lazy, startTransition, useLayoutEffect, useState, type MouseEvent } from "react";
import Landing from "./landing-page";

const Docs = lazy(() => import("./docs-page"));
const base = import.meta.env.BASE_URL;
const pages = new Set([base, `${base}index.html`, `${base}docs.html`]);

export function Site() {
  const [url, setUrl] = useState(() => new URL(location.href));
  const docs = url.pathname === `${base}docs.html`;

  useLayoutEffect(() => {
    function syncLocation() {
      startTransition(() => setUrl(new URL(location.href)));
    }
    window.addEventListener("popstate", syncLocation);
    return () => window.removeEventListener("popstate", syncLocation);
  }, []);

  useLayoutEffect(() => {
    document.body.classList.toggle("bg-surface", docs);
    document.body.classList.toggle("bg-background", !docs);
    if (!docs) document.title = "Chief of Staff | Copilot Cowork";
    const target = url.hash && document.getElementById(url.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [url, docs]);

  function navigate(href: string) {
    const next = new URL(href, location.href);
    if (next.href !== location.href) history.pushState(null, "", next);
    startTransition(() => setUrl(next));
  }

  function followLink(event: MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      !(event.target instanceof Element)
    )
      return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (
      !link ||
      link.target ||
      link.hasAttribute("download") ||
      link.origin !== location.origin ||
      !pages.has(link.pathname)
    )
      return;
    event.preventDefault();
    navigate(link.href);
  }

  return (
    <div onClick={followLink}>{docs ? <Docs url={url} navigate={navigate} /> : <Landing />}</div>
  );
}
