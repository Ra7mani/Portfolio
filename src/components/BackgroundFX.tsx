/** Fixed, very subtle animated grid + film grain behind the whole page. */
export function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0 animate-grid-pan opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(215,226,234,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,0.045) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 85%)",
        }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-[0.06]">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}
