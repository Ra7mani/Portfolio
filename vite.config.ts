import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

/** public/ folders whose images are optional (placeholders are shown when a file is missing). */
const OPTIONAL_IMAGE_DIRS = ["projects", "certificates"];
const VIRTUAL_ID = "virtual:public-images";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

/**
 * Exposes the list of files that really exist in the optional image folders, so the app
 * never requests a missing image (no 404s in the console). Re-generated on every build,
 * and live in dev when a file is added or removed.
 */
function publicImages(): Plugin {
  let publicDir = "public";
  const list = () =>
    OPTIONAL_IMAGE_DIRS.flatMap((dir) => {
      const abs = join(publicDir, dir);
      if (!existsSync(abs)) return [];
      return readdirSync(abs, { withFileTypes: true })
        .filter((d) => d.isFile())
        .map((d) => `/${dir}/${d.name}`);
    });

  return {
    name: "public-images",
    configResolved(config) {
      publicDir = config.publicDir;
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      return id === RESOLVED_ID ? `export default ${JSON.stringify(list())};` : undefined;
    },
    configureServer(server) {
      const refresh = (file: string) => {
        const rel = relative(publicDir, file).split(sep)[0];
        if (!rel || !OPTIONAL_IMAGE_DIRS.includes(rel)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
    },
  };
}

export default defineConfig({
  plugins: [react(), publicImages()],
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 600,
  },
});
