export function LoadingIndicator({
  placement,
}: {
  placement: "initial" | "navigation" | "section";
}) {
  return (
    <div role="status" className="loading-indicator" data-placement={placement}>
      <span className="sr-only">
        {placement === "section" ? "Loading interactive example" : "Loading ChiefOS"}
      </span>
    </div>
  );
}
