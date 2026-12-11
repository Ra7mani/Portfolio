# Mohamed Rahmani: Portfolio

React 18 · TypeScript (strict) · Vite 5 · Tailwind CSS 3 · Framer Motion · Lucide React.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit + vite build -> dist/
npm run preview    # serve the production build
npm run assets     # re-generate optimized WebP files from docs/public/ (see below)
npm run meta-images  # re-generate favicon set + placeholder og-image.png from public/favicon.svg
```

## Editing content

All text lives in `src/content/*.ts` (EN + FR side by side). Components never hold copy.

| File | What it holds |
| --- | --- |
| `site.ts` | email, LinkedIn, GitHub |
| `hero.ts`, `about.ts`, `contact.ts`, `ui.ts` | page copy and UI labels |
| `tech.ts` | marquee tiles |
| `expertise.ts` | 5 expertise items + chips (`level: "studied"` = dashed chip) |
| `projects.ts` | 4 featured + 11 other projects |
| `journey.ts`, `achievements.ts`, `certifications.ts` | timeline, distinctions, certificates |
| `assets.ts` | paths of the portrait / 3D images |

A value written as `{ todo: "..." }` is hidden on the site until you replace it with a real value.

## Images: drop files here (no code change needed)

Placeholders turn into images as soon as the file exists (the list of present files is built at
build time, so missing images never trigger a 404). A `.webp` or `.jpg` with the same name also fills
a `.png` slot: prefer WebP and keep every file in `public/` under 800 KB.

**Featured projects** (`public/projects/`; recommended sizes: `-1` 1200×800, `-2` 1200×900, `-3` 1200×1500)

- `parklink-1.png`, `parklink-2.png`, `parklink-3.png`
- `smartcv-1.png`, `smartcv-2.png`, `smartcv-3.png`
- `fasila-1.png`, `fasila-2.png`, `fasila-3.png`
- `byd-ev-1.png`, `byd-ev-2.png`, `byd-ev-3.png`

**Certificates** (`public/certificates/`, ~2000×1414, landscape)

- AI & Data: `datacamp-ai-engineer.png`, `datacamp-data-analyst.png`, `nvidia-deep-learning.png`, `kodekloud-ai-fundamentals.png`, `python-fundamentals.png`
- Cloud & DevOps: `aws-cloud-foundations.png`, `kodekloud-git.png`, `kodekloud-linux.png`
- Dev & Databases: `microsoft-csharp.png`, `gate-angular-spring.png`, `oracle-mysql-heatwave.png`, `kodekloud-databases.png`
- Networking & Security: `cisco-ccna1.png`, `cisco-ccna2.png`, `cisco-cybersecurity.png`

**Portrait / 3D** (already in place as optimized WebP, generated from `docs/public/` by `npm run assets`):
`public/me/portrait.webp`, `public/me/me-3d.webp`, `public/3d/{neural-orb,code-cube,tree-fasila,data-chart,phone-flutter,server-docker}.webp`.
To replace one: overwrite the source in `docs/public/` and run `npm run assets`, or drop a new file in `public/` and update `src/content/assets.ts`.

**Social preview**: `public/og-image.png` (1200×630, ideally < 300 KB). The current file is a generated
placeholder (`npm run meta-images`). Overwrite it with your own design; afterwards use
`npm run meta-images -- --skip-og` to refresh only the icons.

## Deploy (Vercel)

Framework preset **Vite** (build `npm run build`, output `dist`). The domain
`https://mohamedrahmani.website` is set in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
`npm run build` also prerenders the home page into `dist/index.html` (`scripts/prerender.mjs`), so the
text is in the HTML for search engines.
`vercel.json` only sets cache headers (the site has no client-side routing, so no SPA rewrite).

`docs/` (profile notes, design reference, full-size image sources) is git-ignored and stays local.
