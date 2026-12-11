import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { MotionConfig } from "framer-motion";
import App from "./App";
import { LangProvider } from "./lib/i18n";

/**
 * Build-time render of the home page (English), injected into dist/index.html by
 * scripts/prerender.mjs so crawlers get the full text without running JavaScript.
 * The client then renders normally on top of it (see main.tsx).
 */
export function render(): string {
  return renderToString(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <LangProvider>
          <App />
        </LangProvider>
      </MotionConfig>
    </StrictMode>,
  );
}
