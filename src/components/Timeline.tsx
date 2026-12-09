import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { useRef } from "react";
import type { JourneyItem } from "../content/journey";
import { isTodo } from "../content/types";
import { useLang } from "../lib/i18n";
import { cn } from "../lib/cn";
import { FadeIn } from "./FadeIn";

/** Vertical timeline whose line fills as you scroll. Alternates sides on desktop. */
export function Timeline({ items }: { items: JourneyItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { t } = useLang();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative mx-auto max-w-5xl">
      <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-ink/15 md:left-1/2" />
      <motion.span
        aria-hidden
        className="absolute bottom-0 left-[19px] top-0 w-px origin-top md:left-1/2"
        style={{
          scaleY: reduce ? 1 : fill,
          background: "linear-gradient(180deg, var(--violet-soft), var(--cyan))",
        }}
      />
      {items.map((item, i) => {
        const left = i % 2 === 0;
        const Icon = item.kind === "work" ? Briefcase : GraduationCap;
        const org = isTodo(item.org) ? null : item.org;
        return (
          <li key={item.id} className="relative pb-14 pl-14 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
            <span
              aria-hidden
              className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-surface md:left-1/2 md:-translate-x-1/2"
            >
              <Icon className="h-4 w-4 text-cyan" strokeWidth={1.75} />
            </span>
            <FadeIn
              x={left ? -40 : 40}
              y={0}
              className={cn(left ? "md:col-start-1 md:text-right" : "md:col-start-2")}
            >
              <p className="eyebrow accent-text inline-block">{t(item.period)}</p>
              <h3 className="mt-2 text-lg font-medium leading-snug text-ink sm:text-xl">{t(item.title)}</h3>
              {(org || item.place) && (
                <p className="mt-1 text-sm text-muted">{[org, item.place].filter(Boolean).join(" · ")}</p>
              )}
              {item.bullets.length > 0 && (
                <ul
                  className={cn(
                    "mt-4 max-w-md space-y-2 text-sm leading-relaxed text-ink/75 sm:text-[0.95rem]",
                    left && "md:ml-auto",
                  )}
                >
                  {item.bullets.map((b, bi) => (
                    <li key={bi} className={cn("relative pl-4", left && "md:pl-0 md:pr-4")}>
                      <span
                        aria-hidden
                        className={cn(
                          "absolute left-0 top-[0.65em] h-1 w-1 rounded-full bg-cyan/70",
                          left && "md:left-auto md:right-0",
                        )}
                      />
                      {t(b)}
                    </li>
                  ))}
                </ul>
              )}
            </FadeIn>
          </li>
        );
      })}
    </ol>
  );
}
