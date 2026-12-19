import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "@fontsource-variable/inter/opsz.css";
import { LoadingIndicator } from "./components/loading-indicator";
import { Site } from "./site";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={<LoadingIndicator placement="initial" />}>
      <Site />
    </Suspense>
  </StrictMode>,
);
