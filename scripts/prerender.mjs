// Prerenders the home page into dist/index.html after `vite build`, so search engines and
// link previews get the real text (name, role, skills, projects) without running JavaScript.
// Run by `npm run build`; it needs the client build in dist/ to exist first.
import { build } from "vite";
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const OUT = resolve(".prerender");
const HTML = resolve("dist/index.html");
const ROOT = '<div id="root"></div>';

try {
  // 1. Build the server entry (same Vite config and plugins as the client build).
  await build({
    logLevel: "warn",
    build: {
      ssr: "src/entry-server.tsx",
      outDir: OUT,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
    },
  });

  // 2. Render the app and inject the markup into the built page.
  const { render } = await import(pathToFileURL(resolve(OUT, "entry-server.mjs")).href);
  const appHtml = render();
  const page = await readFile(HTML, "utf8");
  if (!page.includes(ROOT)) throw new Error(`${ROOT} not found in dist/index.html`);
  await writeFile(HTML, page.replace(ROOT, `<div id="root">${appHtml}</div>`));
  console.log(`prerender: injected ${(appHtml.length / 1024).toFixed(0)} KB of HTML into dist/index.html`);
} finally {
  await rm(OUT, { recursive: true, force: true });
}
