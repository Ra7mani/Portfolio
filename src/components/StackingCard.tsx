import { motion, useReducedMotion, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { ReactNode } from "react";

interface StackingCardProps {
  index: number;
  total: number;
  /** Scroll progress (0–1) of the whole stack container. */
  progress: MotionValue<number>;
  children: ReactNode;
}

/** Sticky card that scales down as the following cards stack over it. */
export function StackingCard({ index, total, progress, children }: StackingCardProps) {
  const reduce = useReducedMotion();
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="sticky top-20 flex h-[85vh] items-start justify-center md:top-28">
      <motion.article
        style={{
          scale: reduce ? 1 : scale,
          top: `${index * 28}px`,
          transformOrigin: "top center",
        }}
        className="relative w-full rounded-[32px] border-2 border-ink/80 bg-bg p-4 shadow-[0_-20px_60px_rgba(0,0,0,0.45)] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {children}
      </motion.article>
    </div>
  );
}
