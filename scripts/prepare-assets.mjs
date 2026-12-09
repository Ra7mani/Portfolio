// Converts the raw images in docs/public/ into optimized WebP files in public/.
// Run with: npm run assets
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";

const jobs = [
  ["docs/public/me/portrait.png", "public/me/portrait.webp", 900],
  ["docs/public/me/me-3d.jpg", "public/me/me-3d.webp", 900],
  ["docs/public/3d/neural-orb2.jpg", "public/3d/neural-orb.webp", 720],
  ["docs/public/3d/code-cube2.jpg", "public/3d/code-cube.webp", 720],
  ["docs/public/3d/tree-fasila2.jpg", "public/3d/tree-fasila.webp", 720],
  ["docs/public/3d/data-chart2.jpg", "public/3d/data-chart.webp", 720],
  ["docs/public/3d/phone-flutter2.jpg", "public/3d/phone-flutter.webp", 720],
  ["docs/public/3d/server-docker2.jpg", "public/3d/server-docker.webp", 720],
];

for (const [src, out, width] of jobs) {
  if (!existsSync(src)) {
    console.warn(`skip (missing): ${src}`);
    continue;
  }
  await mkdir(out.slice(0, out.lastIndexOf("/")), { recursive: true });
  const info = await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(out);
  console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
