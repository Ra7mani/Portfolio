import { useEffect, useRef, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { GhostButton } from "../components/GhostButton";
import { Magnet } from "../components/Magnet";
import { contact } from "../content/contact";
import { links, person } from "../content/site";
import { isTodo } from "../content/types";
import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";

/** Copies text to the clipboard, with a fallback for browsers without the async Clipboard API. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function Contact() {
  const { t } = useLang();
  const email = isTodo(links.email) ? null : links.email;
  const linkedin = isTodo(links.linkedin) ? null : links.linkedin;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onEmailClick = async () => {
    if (!email) return;
    // The mailto: link still opens normally; copying happens alongside it.
    if (await copyText(email)) {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="rounded-section section-x relative z-50 -mt-10 overflow-hidden border-t border-line bg-bg pt-24 sm:-mt-12 md:-mt-14 md:pt-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[min(1100px,140vw)] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(118,33,176,0.55), transparent), radial-gradient(closest-side at 70% 60%, rgba(34,211,238,0.3), transparent)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <FadeIn y={20}>
          <span className="eyebrow accent-text">{t(ui.nav.contact)}</span>
        </FadeIn>
        <FadeIn as="h2" y={40} delay={0.05} id="contact-title" className="hero-heading mt-6 font-black uppercase leading-[0.95] tracking-tight">
          <span className="block" style={{ fontSize: "clamp(2.4rem, 8vw, 128px)" }}>
            {t(contact.heading)}
          </span>
        </FadeIn>
        <FadeIn y={20} delay={0.15}>
          <p className="mt-8 max-w-xl text-base text-ink/80 sm:text-lg">{t(contact.note)}</p>
        </FadeIn>

        <FadeIn y={20} delay={0.25} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {email && (
            <Magnet padding={60} strength={4}>
              <a
                href={`mailto:${email}`}
                onClick={onEmailClick}
                title={email}
                className="inline-grid rounded-full px-8 py-3.5 text-sm font-medium uppercase tracking-widest text-white sm:text-base"
                style={{
                  background: "linear-gradient(123deg, #18011F 7%, #7621B0 40%, #2F4FD9 72%, #0E7490 92%, #E58A3C 112%)",
                  outline: "2px solid rgba(255,255,255,0.9)",
                  outlineOffset: "-3px",
                }}
              >
                {/* Both labels share one grid cell so the button keeps its width when the label swaps. */}
                <span
                  aria-hidden={copied}
                  className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-opacity duration-200 ${copied ? "opacity-0" : "opacity-100"}`}
                >
                  <Mail className="h-4 w-4" /> {t(contact.emailLabel)}
                </span>
                <span
                  aria-hidden={!copied}
                  className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-opacity duration-200 ${copied ? "opacity-100" : "opacity-0"}`}
                >
                  ✓ {t(contact.emailCopied)}
                </span>
              </a>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? `${t(contact.emailCopied)}: ${email}` : ""}
              </span>
            </Magnet>
          )}
          {linkedin && (
            <GhostButton href={linkedin} icon={<Linkedin className="h-4 w-4" />}>
              LinkedIn
            </GhostButton>
          )}
          <GhostButton href={links.github} icon={<Github className="h-4 w-4" />}>
            GitHub
          </GhostButton>
        </FadeIn>
      </div>

      <footer className="relative mx-auto mt-28 flex max-w-[1920px] flex-col items-center justify-between gap-4 border-t border-line py-8 text-center text-xs text-ink/50 sm:flex-row sm:text-left md:mt-36">
        <p>
          © {new Date().getFullYear()} {person.fullName}.
        </p>
        <a href="#top" className="inline-flex items-center gap-2 uppercase tracking-widest text-ink/70 hover:text-ink">
          {t(ui.backToTop)} <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </footer>
    </section>
  );
}
