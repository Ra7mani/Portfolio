import { GraduationCap, Globe2, Target, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatedText } from "../components/AnimatedText";
import { Asset3D } from "../components/Asset3D";
import { ContactButton } from "../components/ContactButton";
import { FadeIn } from "../components/FadeIn";
import { about, aboutCards } from "../content/about";
import type { AboutCard } from "../content/about";
import { assets } from "../content/assets";
import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";

const CARD_ICONS: Record<AboutCard["id"], LucideIcon> = {
  education: GraduationCap,
  focus: Sparkles,
  goals: Target,
  mobility: Globe2,
};

export function About() {
  const { t } = useLang();

  return (
    <section id="about" aria-labelledby="about-title" className="section-x relative pb-24 sm:pb-32">
      <div className="relative flex min-h-[100svh] flex-col items-center justify-center gap-16 py-36 sm:gap-20 md:gap-24 md:py-24">
        {/* Corner assets */}
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute left-[1%] top-[3%] sm:left-[2%] md:left-[4%]">
          <Asset3D
            src={assets.avatar3d}
            alt="3D avatar of Mohamed Rahmani"
            mask="soft"
            blend="lighten"
            glow={false}
            fallback="silhouette"
            floatDelay={-1}
            className="aspect-[4/5] w-[104px] sm:w-[150px] md:w-[200px]"
          />
        </FadeIn>
        <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute right-[1%] top-[4%] sm:right-[2%] md:right-[4%]">
          <Asset3D
            src={assets.neuralOrb}
            alt=""
            blend="screen"
            mask="radial"
            floatDelay={-3}
            className="aspect-square w-[110px] sm:w-[160px] md:w-[210px]"
          />
        </FadeIn>
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[4%] left-[3%] sm:left-[6%] md:left-[10%]">
          <Asset3D
            src={assets.dataChart}
            alt=""
            blend="screen"
            mask="radial"
            floatDelay={-2}
            glowIntensity={0.35}
            className="aspect-square w-[96px] sm:w-[140px] md:w-[180px]"
          />
        </FadeIn>
        <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[4%] right-[3%] sm:right-[6%] md:right-[10%]">
          <Asset3D
            src={assets.codeCube}
            alt=""
            blend="screen"
            mask="radial"
            floatDelay={-5}
            glowIntensity={0.35}
            className="aspect-square w-[104px] sm:w-[160px] md:w-[210px]"
          />
        </FadeIn>

        <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn as="h2" y={40} id="about-title" className="display hero-heading text-center">
            {t(about.heading)}
          </FadeIn>
          <AnimatedText
            key={t(about.paragraph)}
            text={t(about.paragraph)}
            className="max-w-[600px] text-center font-medium leading-relaxed text-ink"
          />
        </div>
        <FadeIn y={20} className="relative z-10">
          <ContactButton>{t(ui.contactMe)}</ContactButton>
        </FadeIn>
      </div>

      <ul className="relative z-10 mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aboutCards.map((card, i) => {
          const Icon = CARD_ICONS[card.id];
          return (
            <FadeIn as="li" key={card.id} delay={i * 0.08} className="card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink/[0.04]">
                  <Icon aria-hidden className="h-5 w-5 text-cyan" strokeWidth={1.5} />
                </span>
                <h3 className="text-base font-medium uppercase tracking-widest text-ink">{t(card.title)}</h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/75">
                {card.lines.map((line) => (
                  <li key={line.en}>{t(line)}</li>
                ))}
              </ul>
            </FadeIn>
          );
        })}
      </ul>
    </section>
  );
}
