import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { useCanHover } from "../hooks/useMediaQuery";

interface MagnetProps {
  children: ReactNode;
  /** Distance (px) around the element where the effect activates. */
  padding?: number;
  /** Higher = weaker pull. */
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

/** Element gently follows the cursor while it is near. Disabled on touch & reduced motion. */
export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const enabled = canHover && !reduce;

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const near =
          Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;
        setActive(near);
        setPos(near ? { x: dx / strength, y: dy / strength } : { x: 0, y: 0 });
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, [enabled, padding, strength]);

  return (
    <div ref={ref} className={className}>
      <div
        style={{
          transform: enabled ? `translate3d(${pos.x}px, ${pos.y}px, 0)` : undefined,
          transition: active ? activeTransition : inactiveTransition,
          willChange: enabled ? "transform" : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}
