import { useDeferredValue, useEffect, useRef, type ComponentType } from "react";
import { useStore } from "zustand";

import { LoadingIndicator } from "../../../components/loading-indicator";
import { Text } from "../../../components/text";
import { useScopedStore } from "../../../use-scoped-store";
import { StaticFlow } from "./static-flow";

const STATIC_LEAD =
  "Four skills can start a run. Each one asks the shared helpers for what it needs.";
const INTERACTIVE_LEAD =
  "Pick a starting point, then step through an example run to see which skills ask each other for help, and why.";

type FlowLoad =
  | { status: "idle" | "loading" | "failed" }
  | { status: "ready"; Flow: ComponentType };

// The interactive flow and Motion load only when this section nears the screen.
// The static map shows until then, and stays if the load fails.
function SkillsFlow() {
  const loader = useScopedStore<FlowLoad>(() => ({ status: "idle" }));
  const state = useDeferredValue(useStore(loader));
  const anchor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = anchor.current;
    if (!node) return;

    let cancelled = false;
    const load = () => {
      loader.setState({ status: "loading" }, true);
      import("./flow")
        .then((module) => {
          if (!cancelled) loader.setState({ status: "ready", Flow: module.Flow }, true);
        })
        .catch((error) => {
          if (cancelled) return;
          console.error("Could not load the interactive skills example", error);
          loader.setState({ status: "failed" }, true);
        });
    };

    if (!("IntersectionObserver" in window)) {
      load();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [loader]);

  return (
    <figure className="flex flex-col gap-4" aria-labelledby="skills-flow-heading">
      <div className="flex flex-col gap-2">
        <Text as="h2" id="skills-flow-heading" variant="display-sm">
          How the skills work together
        </Text>
        <Text as="p" variant="content" className="max-w-2xl text-foreground/75">
          {state.status === "ready" ? INTERACTIVE_LEAD : STATIC_LEAD}
        </Text>
      </div>
      <div ref={anchor} className="relative">
        {state.status === "ready" ? <state.Flow /> : <StaticFlow />}
        {state.status === "loading" && <LoadingIndicator placement="section" />}
      </div>
      {state.status === "failed" && (
        <p role="alert">
          The interactive example could not load. The static guide is still available.
        </p>
      )}
    </figure>
  );
}

export { SkillsFlow };
