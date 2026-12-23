import { lazy, useDeferredValue, useLayoutEffect, type MouseEvent } from "react";
import { create } from "zustand";
import { LoadingIndicator } from "./components/loading-indicator";

const Landing = lazy(() => import("./landing-page"));
const Docs = lazy(() => import("./docs-page"));
const base = import.meta.env.BASE_URL;
const pages = new Set([base, `${base}index.html`, `${base}docs.html`]);
const useNavigation = create(() => ({ url: currentUrl() }));

function currentUrl() {
  const url = new URL(location.href);
  if (url.pathname === `${base}docs.html` && url.searchParams.get("topic") === "chief-os-design") {
    const reference = url.searchParams.get("reference");
    const visual = reference === "palette.md" || reference === "card.md";
    url.searchParams.set("topic", visual ? "chief-os-brief" : "chief-os-voice");
    if (url.hash === "#chiefos-design") url.hash = "#chiefos-voice";
  }
  return url;
}

function syncLocation() {
  useNavigation.setState({ url: currentUrl() });
}

export function Site() {
  const requested = useNavigation((state) => state.url);
  // External store writes are synchronous. Keep the current route visible until the next is ready.
  const url = useDeferredValue(requested);
  const docs = url.pathname === `${base}docs.html`;

  useLayoutEffect(() => {
    window.addEventListener("popstate", syncLocation);
    return () => window.removeEventListener("popstate", syncLocation);
  }, []);

  useLayoutEffect(() => {
    document.body.classList.toggle("bg-surface", docs);
    document.body.classList.toggle("bg-background", !docs);
    if (!docs) document.title = "Chief of Staff | Copilot Cowork";
    const target = url.hash && document.getElementById(url.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }, [url, docs]);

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
    if (link.href !== location.href) history.pushState(null, "", link.href);
    syncLocation();
  }

  return (
    <div onClick={followLink}>
      {docs ? <Docs url={url} /> : <Landing />}
      {requested !== url && <LoadingIndicator placement="navigation" />}
    </div>
  );
}
