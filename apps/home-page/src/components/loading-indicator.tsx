import { cn } from "cnfast";

export function LoadingIndicator({
  placement,
}: {
  placement: "initial" | "navigation" | "section";
}) {
  return (
    <div
      role="status"
      className={cn(
        "pointer-events-none fixed top-1/2 left-1/2 h-[3px] w-24 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-foreground/10 before:block before:h-full before:w-2/5 before:translate-x-3/4 before:rounded-full before:bg-linear-to-r before:from-card-sage before:to-foreground before:to-75% before:content-[''] motion-safe:before:animate-loading-sweep",
        placement === "navigation" && "top-0 z-20 w-[clamp(7rem,22vw,14rem)] translate-y-0",
        placement === "section" && "absolute -top-2",
        placement !== "initial" &&
          "motion-safe:animate-fade-in-fast motion-safe:[animation-delay:100ms]",
      )}
    >
      <span className="sr-only">
        {placement === "section" ? "Loading interactive example" : "Loading ChiefOS"}
      </span>
    </div>
  );
}
