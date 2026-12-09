import { Asset3D } from "../components/Asset3D";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { TechChip } from "../components/TechChip";
import { expertise, expertiseHeading } from "../content/expertise";
import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";

export function Expertise() {
  const { t } = useLang();

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="rounded-section section-x relative z-10 bg-paper py-20 text-bg sm:py-24 md:py-32"
    >
      <SectionHeading tone="dark" id="expertise-title">
        {t(expertiseHeading)}
      </SectionHeading>

      <FadeIn y={16} className="mx-auto mb-12 mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-3 sm:mb-16 md:mb-24">
        <TechChip name={t(ui.techLegend.used)} tone="light" />
        <TechChip name={t(ui.techLegend.studied)} level="studied" tone="light" />
      </FadeIn>

      <ol className="mx-auto max-w-5xl">
        {expertise.map((item, i) => (
          <FadeIn
            as="li"
            key={item.id}
            delay={i * 0.1}
            className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-bg/15 py-8 last:border-b sm:gap-x-8 sm:py-10 md:grid-cols-[auto_1fr_auto] md:gap-x-10 md:py-12"
          >
            <span
              aria-hidden
              className="font-black leading-[0.8] text-bg"
              style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h3
                className="font-medium uppercase leading-tight"
                style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
              >
                {t(item.title)}
              </h3>
              <p
                className="mt-3 max-w-2xl font-light leading-relaxed opacity-70"
                style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.2rem)" }}
              >
                {t(item.description)}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {item.tech.map((tech) => (
                  <li key={tech.name}>
                    <TechChip name={tech.name} level={tech.level} tone="light" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden md:block">
              <div className="relative h-36 w-36 overflow-hidden rounded-[2rem] bg-bg lg:h-44 lg:w-44">
                <Asset3D
                  src={item.asset}
                  alt=""
                  blend="screen"
                  mask="radial"
                  floatDelay={-i * 1.3}
                  glowIntensity={0.45}
                  className="absolute inset-3"
                />
              </div>
            </div>
          </FadeIn>
        ))}
      </ol>
    </section>
  );
}
