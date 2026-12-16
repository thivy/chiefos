import logo from "../assets/logo.webp";
import { Button } from "./button";

function SiteHeader() {
  return (
    <header className="border-b border-foreground/10 bg-surface">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:gap-8"
      >
        <a
          href={import.meta.env.BASE_URL}
          aria-label="ChiefOS home"
          className="mr-auto flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <img src={logo} alt="" className="size-9" />
          ChiefOS
        </a>
        <a href="docs.html" className="text-sm font-medium hover:underline">
          Docs
        </a>
        <Button as="a" href="docs.html?topic=get-started">
          Get started
        </Button>
      </nav>
    </header>
  );
}

export { SiteHeader };
