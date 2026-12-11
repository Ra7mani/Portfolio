import { ImageIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { resolvePublicImage } from "../lib/publicImages";

interface ImageSlotProps {
  src?: string;
  alt: string;
  /** CSS aspect-ratio, e.g. "16/10". Omit when the parent sets the height. */
  ratio?: string;
  /** Text shown on the placeholder. */
  label: string;
  /** Recommended size, e.g. "1200 × 800". */
  dims?: string;
  /** Short text (e.g. the file name) shown instead of `label` on small screens. */
  shortLabel?: string;
  className?: string;
  rounded?: string;
}

/**
 * Shows the image when the file exists, otherwise an explicit placeholder that says
 * where to drop the file. Adding the file is the only step needed to replace it.
 */
export function ImageSlot({
  src,
  alt,
  ratio,
  label,
  dims,
  shortLabel,
  className,
  rounded = "rounded-3xl",
}: ImageSlotProps) {
  src = resolvePublicImage(src);
  const [status, setStatus] = useState<"loading" | "ok" | "missing">(src ? "loading" : "missing");

  return (
    <div
      className={cn("relative overflow-hidden", rounded, className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {src && status !== "missing" && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus("ok")}
          onError={() => setStatus("missing")}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
            status === "ok" ? "opacity-100" : "opacity-0",
          )}
        />
      )}
      {/* While loading: a plain backdrop. The "drop file" hint is only for files that are really missing,
          so it never reaches visitors or the prerendered HTML. */}
      {status === "loading" && <div aria-hidden className={cn("absolute inset-0 bg-[#111114]", rounded)} />}
      {status === "missing" && <Placeholder label={label} shortLabel={shortLabel} dims={dims} rounded={rounded} />}
    </div>
  );
}

function Placeholder({
  label,
  shortLabel,
  dims,
  rounded,
}: {
  label: string;
  shortLabel?: string;
  dims?: string;
  rounded: string;
}) {
  return (
    <div
      className={cn("absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center", rounded)}
      style={{
        background:
          "radial-gradient(120% 90% at 0% 0%, rgba(118,33,176,0.28), transparent 55%), radial-gradient(110% 90% at 100% 100%, rgba(34,211,238,0.18), transparent 55%), #111114",
      }}
    >
      <div
        aria-hidden
        className={cn("pointer-events-none absolute inset-2", rounded)}
        style={{
          border: "1.5px dashed rgba(165, 94, 234, 0.55)",
          backgroundImage:
            "linear-gradient(rgba(215,226,234,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <ImageIcon aria-hidden className="relative h-6 w-6 text-cyan/80 sm:h-7 sm:w-7" strokeWidth={1.5} />
      {shortLabel && (
        <p className="relative break-all font-mono text-[0.6rem] leading-snug text-ink/60 sm:hidden">{shortLabel}</p>
      )}
      <p
        className={cn(
          "relative max-w-[30ch] break-words text-[0.7rem] leading-snug text-ink/70 sm:text-xs",
          shortLabel && "hidden sm:block",
        )}
      >
        {label}
      </p>
      {dims && (
        <p className={cn("relative font-mono text-[0.65rem] text-ink/45", shortLabel && "hidden sm:block")}>
          {dims} px
        </p>
      )}
    </div>
  );
}
