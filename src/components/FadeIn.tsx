import { motion, useReducedMotion } from "framer-motion";
import type { MotionProps } from "framer-motion";
import type { ComponentType, ReactNode } from "react";

type Tag = "div" | "section" | "li" | "p" | "span" | "h1" | "h2" | "h3" | "article" | "header" | "nav" | "ul";

interface FadeInProps {
  as?: Tag;
  children?: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  id?: string;
}

/** The subset of props FadeIn passes to the underlying motion element. */
type FadeElement = ComponentType<MotionProps & { className?: string; id?: string; children?: ReactNode }>;

const EASE = [0.25, 0.1, 0.25, 1] as const;
const cache = new Map<Tag, FadeElement>();

/** Creates (once per tag) a motion component via motion.create. */
function motionFor(tag: Tag): FadeElement {
  const existing = cache.get(tag);
  if (existing) return existing;
  const created = motion.create(tag) as unknown as FadeElement;
  cache.set(tag, created);
  return created;
}

/** Fades + slides its children in once, when scrolled into view. */
export function FadeIn({
  as = "div",
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  id,
}: FadeInProps) {
  const reduce = useReducedMotion();
  const Comp = motionFor(as);
  return (
    <Comp
      id={id}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration: reduce ? 0.3 : duration, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}
