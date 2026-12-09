import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import { cn } from "../lib/cn";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

/** Each character goes from 0.2 to 1 opacity as the paragraph scrolls through the viewport. */
export function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });

  if (reduce) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(" ");
  const total = text.length;
  let index = 0;

  return (
    <p ref={ref} className={cn("relative", className)} aria-label={text}>
      {words.map((word, wi) => {
        const chars = word.split("").map((ch) => {
          const start = index / total;
          const end = start + 1 / total;
          index += 1;
          return { ch, start, end };
        });
        index += 1; // the space
        return (
          <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
            {chars.map((c, ci) => (
              <Char key={ci} progress={scrollYProgress} range={[c.start, c.end]}>
                {c.ch}
              </Char>
            ))}
            {wi < words.length - 1 && <span>&nbsp;</span>}
          </span>
        );
      })}
    </p>
  );
}

function Char({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative">
      <span className="invisible">{children}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
}
