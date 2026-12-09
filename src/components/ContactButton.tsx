import type { ReactNode } from "react";
import { cn } from "../lib/cn";

interface ContactButtonProps {
  href?: string;
  children: ReactNode;
  className?: string;
  size?: "md" | "sm";
  onClick?: () => void;
}

/** Gradient pill CTA. */
export function ContactButton({ href = "#contact", children, className, size = "md", onClick }: ContactButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center justify-center rounded-full font-medium uppercase tracking-widest text-white",
        "transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]",
        size === "md"
          ? "px-8 py-3 text-xs sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
          : "px-5 py-2 text-[0.7rem] sm:text-xs",
        className,
      )}
      style={{
        background:
          "linear-gradient(123deg, #18011F 7%, #7621B0 40%, #2F4FD9 72%, #0E7490 92%, #E58A3C 112%)",
        boxShadow:
          "0px 4px 18px rgba(118, 33, 176, 0.35), 4px 4px 12px rgba(119, 33, 177, 0.9) inset",
        outline: "2px solid rgba(255,255,255,0.9)",
        outlineOffset: "-3px",
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: "0 0 28px rgba(34, 211, 238, 0.45)" }}
      />
      <span className="relative">{children}</span>
    </a>
  );
}
