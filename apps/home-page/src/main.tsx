import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Site } from "./site";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense
      fallback={
        <p role="status" className="p-6">
          Loading ChiefOS…
        </p>
      }
    >
      <Site />
    </Suspense>
  </StrictMode>,
);
