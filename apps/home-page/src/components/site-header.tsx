import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useStore } from "zustand";
import logo from "../assets/logo.webp";
import { useScopedStore } from "../use-scoped-store";
import { ArrowUpRightIcon, XIcon } from "./icons";
import { docsButton } from "../docs-classes";

function SiteHeader({ children }: { children: (query: string) => ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useScopedStore(() => ({ open: false, query: "" }));
  const { open, query } = useStore(search);

  const openSearch = useCallback(() => {
    dialog.current?.showModal();
    search.setState({ open: true });
  }, [search]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [openSearch]);

  return (
    <header className="sticky top-0 z-10 border-b border-foreground/10 bg-surface">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[94rem] items-center gap-[clamp(0.6rem,1.5vw,1.25rem)] px-[clamp(1rem,2.5vw,2rem)]"
      >
        <a
          href={import.meta.env.BASE_URL}
          aria-label="ChiefOS home"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <img src={logo} alt="" className="size-8 rounded-md bg-white" />
          ChiefOS
        </a>
        <span className="hidden text-xl font-light opacity-40 sm:inline">/</span>
        <a href="docs.html" className="hidden font-medium sm:inline">
          Docs
        </a>
        <button
          type="button"
          className="ml-auto inline-flex min-h-[2.125rem] items-center justify-center gap-2 rounded-md border border-foreground/10 bg-card px-3 py-1 text-sm font-medium text-foreground/70 hover:border-foreground/70 lg:w-60"
          aria-label="Search and browse documentation"
          aria-haspopup="dialog"
          onClick={openSearch}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <span className="hidden lg:inline">Search docs</span>
          <span className="lg:hidden">Menu</span>
          <kbd className="ml-auto hidden rounded border border-current/25 px-1.5 text-xs lg:inline">
            Ctrl K
          </kbd>
        </button>
        <a
          href="https://github.com/thivy/chiefos"
          className="hidden items-center gap-1 text-sm sm:flex"
        >
          GitHub <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </a>
        <a className={`${docsButton} shrink-0 whitespace-nowrap`} href="?topic=get-started">
          Get started
        </a>
      </nav>
      <dialog
        ref={dialog}
        className="mx-auto mt-[12dvh] max-h-[80dvh] w-[min(32rem,94vw)] rounded-2xl border border-foreground/10 bg-surface text-foreground shadow-[0_16px_64px_#0002] backdrop:bg-black/45"
        aria-label="Browse documentation"
        onClose={() => search.setState(search.getInitialState())}
        onKeyDown={(event) => {
          if (event.key === "Escape") event.currentTarget.close();
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target instanceof Element && event.target.closest("a"))
          ) {
            event.currentTarget.close();
          }
        }}
      >
        <div>
          <div className="flex gap-3 border-b border-foreground/10 px-5 py-4">
            <input
              type="search"
              aria-label="Find a topic or skill"
              placeholder="Find a topic or skill…"
              className="min-w-0 flex-1 outline-none"
              value={query}
              onChange={(event) => search.setState({ query: event.target.value })}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  dialog.current?.querySelector("a")?.click();
                }
              }}
            />
            <button type="button" aria-label="Close menu" onClick={() => dialog.current?.close()}>
              <XIcon className="size-5" />
            </button>
          </div>
          <nav aria-label="Search results" className="max-h-[60dvh] overflow-y-auto p-3">
            {open && children(query)}
          </nav>
        </div>
      </dialog>
    </header>
  );
}

export { SiteHeader };
