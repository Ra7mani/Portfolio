import { FadeIn } from "./FadeIn";
import { cn } from "../lib/cn";

interface SectionHeadingProps {
  children: string;
  eyebrow?: string;
  tone?: "gradient" | "dark";
  className?: string;
  id?: string;
}

/** Display size, shrunk so the longest word always fits the viewport (~0.68em per glyph). */
function fitSize(text: string): string {
  const longest = Math.max(...text.split(/\s+/).map((w) => w.length));
  return `min(var(--fs-display), calc(90vw / (${longest} * 0.68)))`;
}

export function SectionHeading({ children, eyebrow, tone = "gradient", className, id }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4 text-center", className)}>
      {eyebrow && (
        <FadeIn y={20}>
          <span className={cn("eyebrow", tone === "dark" ? "text-bg/60" : "accent-text")}>{eyebrow}</span>
        </FadeIn>
      )}
      <FadeIn as="h2" y={40} id={id} className={cn("display", tone === "dark" ? "text-bg" : "hero-heading")}>
        <span className="block" style={{ fontSize: fitSize(children) }}>
          {children}
        </span>
      </FadeIn>
    </div>
  );
}
