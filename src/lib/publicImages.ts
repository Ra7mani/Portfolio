import files from "virtual:public-images";

const available = new Set(files);
const OPTIONAL_PREFIXES = ["/projects/", "/certificates/"];
const ALT_EXTENSIONS = [".webp", ".avif", ".jpg", ".jpeg", ".png"];

/**
 * Returns the URL to load for an optional image, or undefined when no file exists
 * (so the placeholder is shown without a 404 request). A file with the same name but
 * another extension also matches: dropping `smartcv-1.webp` fills the `smartcv-1.png` slot.
 * Paths outside the optional folders are returned unchanged.
 */
export function resolvePublicImage(src: string | undefined): string | undefined {
  if (!src || !OPTIONAL_PREFIXES.some((p) => src.startsWith(p))) return src;
  if (available.has(src)) return src;
  const base = src.replace(/\.[^./]+$/, "");
  return ALT_EXTENSIONS.map((ext) => base + ext).find((candidate) => available.has(candidate));
}
