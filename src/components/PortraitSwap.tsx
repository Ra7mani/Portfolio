import { useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Asset3D } from "./Asset3D";
import { cn } from "../lib/cn";

interface PortraitSwapProps {
  photo: string;
  avatar: string;
  photoAlt: string;
  avatarAlt: string;
  hint: string;
  className?: string;
}

/**
 * Signature interaction: the real portrait crossfades to the 3D avatar on hover
 * (desktop) or tap (touch). Both images share the same box, so there is no layout shift.
 */
export function PortraitSwap({ photo, avatar, photoAlt, avatarAlt, hint, className }: PortraitSwapProps) {
  const [hovered, setHovered] = useState(false);
  const [toggled, setToggled] = useState(false);
  const reduce = useReducedMotion();
  const show3d = hovered || toggled;
  const fade = reduce ? "transition-none" : "transition-opacity duration-500 ease-in-out";

  return (
    <button
      type="button"
      aria-pressed={show3d}
      aria-label={hint}
      title={hint}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onClick={(e) => {
        // Mouse users get the hover effect; taps (touch) and keyboard toggle.
        const isMouseClick = e.detail > 0 && window.matchMedia("(hover: hover)").matches;
        if (!isMouseClick) setToggled((v) => !v);
      }}
      className={cn("relative block aspect-[4/5] w-full cursor-pointer rounded-[2rem]", className)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-[5%] bottom-[5%] top-[15%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 45%, rgba(118,33,176,0.55), transparent 60%), radial-gradient(circle at 70% 60%, rgba(34,211,238,0.35), transparent 60%)",
          filter: "blur(50px)",
        }}
      />
      <Asset3D
        src={photo}
        alt={photoAlt}
        priority
        float={false}
        glow={false}
        mask="none"
        blend="normal"
        fallback="silhouette"
        className={cn("absolute inset-0", fade, show3d ? "opacity-0" : "opacity-100")}
        imgClassName="object-bottom"
      />
      {/* me-3d has a black background: "lighten" + a soft mask let it blend into the page */}
      <Asset3D
        src={avatar}
        alt={avatarAlt}
        float={false}
        glow={false}
        mask="soft"
        blend="lighten"
        fallback="silhouette"
        className={cn("absolute inset-0", fade, show3d ? "opacity-100" : "opacity-0")}
        imgClassName="object-bottom"
      />
    </button>
  );
}
