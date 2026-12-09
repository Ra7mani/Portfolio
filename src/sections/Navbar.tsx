import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ContactButton } from "../components/ContactButton";
import { LangToggle } from "../components/LangToggle";
import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";
import { cn } from "../lib/cn";

const NAV = [
  { id: "about", label: ui.nav.about },
  { id: "expertise", label: ui.nav.expertise },
  { id: "projects", label: ui.nav.projects },
  { id: "journey", label: ui.nav.journey },
  { id: "certifications", label: ui.nav.certifications },
  { id: "contact", label: ui.nav.contact },
] as const;

export function Navbar() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.6) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg focus:translate-y-0"
      >
        {t(ui.nav.skip)}
      </a>
      <motion.header
        initial={reduce ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled ? "glass border-b border-line" : "border-b border-transparent",
        )}
      >
        <nav
          aria-label="Main"
          className="section-x mx-auto flex h-16 max-w-[1920px] items-center justify-between gap-4 md:h-[72px]"
        >
          <a href="#top" className="text-lg font-bold tracking-tight text-ink md:text-xl" aria-label="Mohamed Rahmani, home">
            M<span className="accent-text">.</span>R
          </a>

          <ul className="hidden items-center gap-1 lg:flex xl:gap-3">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-sm font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70 xl:text-[0.95rem]",
                    active === n.id ? "text-ink" : "text-ink/70",
                  )}
                >
                  {t(n.label)}
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LangToggle />
            <ContactButton size="sm" className="hidden sm:inline-flex">
              {t(ui.contactMe)}
            </ContactButton>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full border border-ink/25 p-2 text-ink lg:hidden"
              aria-label={t(ui.nav.openMenu)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[75] flex w-[min(86vw,380px)] flex-col border-l border-line bg-surface p-6 lg:hidden"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex items-center justify-between">
                <LangToggle />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-ink/25 p-2 text-ink"
                  aria-label={t(ui.nav.closeMenu)}
                  autoFocus
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-10 flex flex-col gap-1">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.id}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.35 }}
                  >
                    <a
                      href={`#${n.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 border-b border-line py-4 text-2xl font-semibold uppercase tracking-tight text-ink"
                    >
                      <span className="text-xs font-normal text-ink/40">0{i + 1}</span>
                      {t(n.label)}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ContactButton className="w-full" onClick={() => setOpen(false)}>
                  {t(ui.contactMe)}
                </ContactButton>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
