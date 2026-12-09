import { useState } from "react";
import type { CSSProperties, ImgHTMLAttributes } from "react";
import { cn } from "../lib/cn";

type BlendMode = NonNullable<CSSProperties["mixBlendMode"]>;

export interface Asset3DProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "className" | "style"> {
  src: string;
  alt: string;
  /**
   * mix-blend-mode of the image. "screen" makes a black background disappear
   * on the dark sections; use "normal" for transparent PNGs.
   */
  blend?: BlendMode;
  /**
   * "radial" fades square edges (round objects), "soft" fades an elliptical
   * portrait-shaped area, "none" for transparent PNGs.
   */
  mask?: "none" | "radial" | "soft";
  /** Soft violet/cyan glow behind the asset. */
  glow?: boolean;
  /** Glow strength, 0–1. */
  glowIntensity?: number;
  /** Slow vertical float animation. */
  float?: boolean;
  /** Negative delay (s) to de-sync several floating assets. */
  floatDelay?: number;
  /** Placeholder style when the file is missing. */
  fallback?: "blob" | "silhouette";
  /** Load eagerly (above the fold). */
  priority?: boolean;
  /** Sizing / positioning classes for the wrapper. */
  className?: string;
  /** Classes for the <img>, e.g. object-position. */
  imgClassName?: string;
  style?: CSSProperties;
}

/** True when the caller already sets a CSS position class. */
const hasPosition = (cls?: string) => /\b(absolute|fixed|sticky)\b/.test(cls ?? "");

const MASKS: Record<"radial" | "soft", string> = {
  radial: "radial-gradient(circle at center, #000 55%, transparent 70%)",
  // Fades fully before the image edges, so a non-transparent background (e.g. me-3d) never
  // shows a square edge, even when mix-blend-mode is isolated by an animated parent.
  soft: "radial-gradient(ellipse 50% 50% at 50% 48%, #000 55%, transparent 100%)",
};

/**
 * Decorative 3D image with lazy loading, glow, float and a graceful fallback
 * (gradient blob or silhouette) if the file is missing.
 */
export function Asset3D({
  src,
  alt,
  blend = "normal",
  mask = "none",
  glow = true,
  glowIntensity = 0.5,
  float = true,
  floatDelay = 0,
  fallback = "blob",
  priority = false,
  className,
  imgClassName,
  style,
  onError,
  ...imgProps
}: Asset3DProps) {
  const [failed, setFailed] = useState(false);
  const a = Math.min(Math.max(glowIntensity, 0), 1);

  return (
    <div
      className={cn(!hasPosition(className) && "relative", float && "animate-float", className)}
      style={{ animationDelay: float ? `${floatDelay}s` : undefined, ...style }}
    >
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-[15%] rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 40%, rgba(118,33,176,${a}) 0%, transparent 55%), radial-gradient(circle at 65% 60%, rgba(34,211,238,${a * 0.7}) 0%, transparent 55%)`,
            filter: "blur(40px)",
          }}
        />
      )}
      {failed ? (
        <Fallback kind={fallback} label={alt} />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          {...imgProps}
          onError={(e) => {
            setFailed(true);
            onError?.(e);
          }}
          className={cn("relative block h-full w-full select-none object-contain", imgClassName)}
          style={{
            mixBlendMode: blend,
            ...(mask !== "none" && { maskImage: MASKS[mask], WebkitMaskImage: MASKS[mask] }),
          }}
        />
      )}
    </div>
  );
}

function Fallback({ kind, label }: { kind: "blob" | "silhouette"; label: string }) {
  if (kind === "silhouette") {
    return (
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 400 500"
        className="relative h-full w-full"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="sil" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7621B0" stopOpacity="0.85" />
            <stop offset="1" stopColor="#22D3EE" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="170" r="88" fill="url(#sil)" />
        <path d="M40 500 C40 360 110 290 200 290 C290 290 360 360 360 500 Z" fill="url(#sil)" />
      </svg>
    );
  }
  return (
    <div role="img" aria-label={label} className="relative flex h-full w-full items-center justify-center">
      <div
        className="aspect-square w-3/4 rounded-[42%_58%_63%_37%/41%_44%_56%_59%]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), transparent 40%), linear-gradient(135deg, #7621B0, #22D3EE)",
          boxShadow: "inset -12px -16px 40px rgba(0,0,0,0.35)",
        }}
      />
    </div>
  );
}
