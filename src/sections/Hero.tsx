import type { CSSProperties } from "react";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { ContactButton } from "../components/ContactButton";
import { PortraitSwap } from "../components/PortraitSwap";
import { assets } from "../content/assets";
import { hero } from "../content/hero";
import { person } from "../content/site";
import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";

export function Hero() {
  const { t } = useLang();
  // The <h1> carries the full name (main search query). Phones: intro, first name and
  // last name on three big lines; from `sm` up: one line.
  const lines = [t(hero.intro), person.firstName, person.fullName.slice(person.firstName.length + 1)];
  const oneLine = lines.join(" ").length;
  const longest = Math.max(...lines.map((l) => l.length));
  // Fit the heading to the viewport width, whatever the language (~0.6em per glyph).
  const headingVars = {
    "--h-one": `min(17.5vw, calc(94vw / (${oneLine} * 0.6)))`,
    "--h-two": `min(24vw, calc(88vw / (${longest} * 0.74)))`,
  } as CSSProperties;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-x-clip pt-20 md:pt-24"
    >
      <div className="section-x relative z-20">
        <FadeIn delay={0.15} y={40} className="overflow-hidden">
          <h1
            id="hero-title"
            className="hero-heading w-full whitespace-nowrap text-center font-black uppercase leading-[0.9] tracking-tight text-[length:var(--h-two)] sm:leading-none sm:text-[length:var(--h-one)]"
            style={headingVars}
          >
            {lines.map((line, i) => (
              <span key={i}>
                {i > 0 && <span className="hidden sm:inline"> </span>}
                <span className="block sm:inline">{line}</span>
              </span>
            ))}
          </h1>
        </FadeIn>

        <div className="mt-4 flex flex-col gap-4 md:mt-6 lg:flex-row lg:items-start lg:justify-between">
          <FadeIn delay={0.3} y={20}>
            <p className="max-w-[34ch] text-sm font-normal leading-snug text-ink/85 sm:text-base lg:max-w-[40ch] lg:text-lg">
              {t(hero.tagline)}
            </p>
          </FadeIn>
          <FadeIn delay={0.4} y={20}>
            <ul className="flex flex-wrap gap-2 lg:max-w-[340px] lg:justify-end">
              {hero.chips.map((chip) => (
                <li
                  key={chip.en}
                  className="glass rounded-full border border-line px-3 py-1.5 text-[0.7rem] font-normal uppercase tracking-wider text-ink/90 sm:text-xs"
                >
                  <span aria-hidden className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan align-middle" />
                  {t(chip)}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>

      {/* Portrait */}
      <div className="pointer-events-none relative z-10 flex flex-1 items-end justify-center">
        <FadeIn
          delay={0.6}
          y={30}
          className="hero-portrait pointer-events-auto"
        >
          <Magnet padding={150} strength={3}>
            <PortraitSwap
              photo={assets.portrait}
              avatar={assets.avatar3d}
              photoAlt="Portrait of Mohamed Rahmani"
              avatarAlt="3D avatar of Mohamed Rahmani"
              hint={t(ui.portraitHint)}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="section-x pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 pb-7 sm:pb-8 md:pb-10">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-40"
          style={{ background: "linear-gradient(to top, var(--bg) 15%, transparent)" }}
        />
        <FadeIn delay={0.35} y={20} className="pointer-events-auto">
          <p
            className="max-w-[150px] font-light uppercase leading-snug tracking-wide text-ink sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            {t(hero.bottomLine)}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="pointer-events-auto">
          <ContactButton>{t(ui.contactMe)}</ContactButton>
        </FadeIn>
      </div>
    </section>
  );
}
