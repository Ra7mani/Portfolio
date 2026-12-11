import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import App from "./App";
import { LangProvider } from "./lib/i18n";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("#root not found");

// In production #root already holds the prerendered HTML (scripts/prerender.mjs). createRoot
// (not hydrateRoot) replaces it, so a saved French preference never causes a hydration mismatch.
createRoot(root).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <App />
      </LangProvider>
    </MotionConfig>
  </StrictMode>,
);
