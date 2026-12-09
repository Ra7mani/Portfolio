import type { TechLevel } from "../content/types";
import { cn } from "../lib/cn";

interface TechChipProps {
  name: string;
  level?: TechLevel;
  tone?: "dark" | "light";
  className?: string;
}

/** Small pill. Dashed border = studied / learning (not used in a project yet). */
export function TechChip({ name, level = "used", tone = "dark", className }: TechChipProps) {
  const studied = level === "studied";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-normal sm:text-[0.8rem]",
        tone === "dark"
          ? studied
            ? "border border-dashed border-ink/35 text-ink/70"
            : "border border-ink/20 bg-ink/[0.06] text-ink"
          : studied
            ? "border border-dashed border-bg/35 text-bg/65"
            : "border border-bg/15 bg-bg/[0.05] text-bg",
        className,
      )}
      title={studied ? "Studied / learning" : undefined}
    >
      {!studied && (
        <span
          aria-hidden
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: "linear-gradient(135deg, var(--violet-soft), var(--cyan))" }}
        />
      )}
      {name}
    </span>
  );
}
