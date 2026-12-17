import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useStore } from "zustand";
import logo from "../assets/logo.webp";
import { useScopedStore } from "../use-scoped-store";
import { ArrowUpRightIcon, XIcon } from "./icons";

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
    <header className="docs-header">
      <nav aria-label="Main">
        <a
          href={import.meta.env.BASE_URL}
          aria-label="ChiefOS home"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <img src={logo} alt="" className="size-8 rounded-md bg-white" />
          ChiefOS
        </a>
        <span className="text-xl font-light opacity-40">/</span>
        <a href="docs.html" className="font-medium">
          Docs
        </a>
        <button
          type="button"
          className="docs-search"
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
        <a className="docs-action hidden sm:inline-flex" href="?topic=get-started">
          Get started
        </a>
      </nav>
      <dialog
        ref={dialog}
        className="docs-dialog"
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
          <div className="flex gap-3 border-b border-[var(--docs-line)] px-5 py-4">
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
