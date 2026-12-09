import type { ReactNode } from "react";
import { cn } from "../lib/cn";

interface GhostButtonProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

/** Outline pill link. External links open in a new tab. */
export function GhostButton({ href, children, icon, className, tone = "light" }: GhostButtonProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border-2 px-6 py-2.5 text-xs font-medium uppercase tracking-widest transition-colors duration-200 sm:px-8 sm:py-3 sm:text-sm",
        tone === "light"
          ? "border-ink text-ink hover:bg-ink/10"
          : "border-bg text-bg hover:bg-bg/10",
        className,
      )}
    >
      {icon}
      {children}
    </a>
  );
}
