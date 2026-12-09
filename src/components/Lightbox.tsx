import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { ImageSlot } from "./ImageSlot";

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  placeholderLabel: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  closeLabel: string;
}

/** Accessible modal viewer with keyboard navigation (Esc, ←, →). */
export function Lightbox({ items, index, onClose, onIndexChange, closeLabel }: LightboxProps) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const item = index !== null ? items[index] : undefined;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (index === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndexChange((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndexChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [open, index, items.length, onClose, onIndexChange]);

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          onClick={onClose}
        >
          <motion.figure
            key={item.src}
            className="relative w-full max-w-4xl"
            initial={reduce ? false : { scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <ImageSlot
              src={item.src}
              alt={item.alt}
              ratio="1.414/1"
              label={item.placeholderLabel}
              dims="2000 × 1414"
              rounded="rounded-2xl"
              className="w-full border border-ink/15"
            />
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-ink">
              <span className="text-lg font-medium">{item.title}</span>
              {item.subtitle && <span className="text-sm text-muted">{item.subtitle}</span>}
            </figcaption>
          </motion.figure>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute right-4 top-4 rounded-full border border-ink/25 bg-surface/80 p-2.5 text-ink transition hover:bg-ink/10 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>
          {items.length > 1 && (
            <>
              <NavButton side="left" onClick={() => onIndexChange((index - 1 + items.length) % items.length)} />
              <NavButton side="right" onClick={() => onIndexChange((index + 1) % items.length)} />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous" : "Next"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute bottom-6 rounded-full border border-ink/25 bg-surface/80 p-2.5 text-ink transition hover:bg-ink/10 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 ${
        side === "left" ? "left-1/2 -translate-x-[120%] sm:left-6 sm:translate-x-0" : "right-1/2 translate-x-[120%] sm:right-6 sm:translate-x-0"
      }`}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}
