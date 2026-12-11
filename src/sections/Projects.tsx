import { useScroll } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useRef } from "react";
import { FadeIn } from "../components/FadeIn";
import { GhostButton } from "../components/GhostButton";
import { ImageSlot } from "../components/ImageSlot";
import { SectionHeading } from "../components/SectionHeading";
import { StackingCard } from "../components/StackingCard";
import { TechChip } from "../components/TechChip";
import { featuredProjects, moreProjects, moreProjectsHeading, projectsHeading } from "../content/projects";
import type { FeaturedProject, MaybeTodo, Project, ProjectType } from "../content/types";
import { isTodo } from "../content/types";
import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";

const MOBILE_CHIP_LIMIT = 7;

const slotLabel = (name: string, n: number, src: string) =>
  `Project image: ${name} ${n}, drop file at /public${src}`;

function TypeLabel({ type }: { type: MaybeTodo<ProjectType> }) {
  const { t } = useLang();
  if (isTodo(type)) return null;
  return (
    <span className="eyebrow self-start whitespace-nowrap rounded-full border border-cyan/40 px-3 py-1 text-cyan">
      {t(ui.projectTypes[type])}
    </span>
  );
}

function link(value: MaybeTodo<string> | undefined): string | null {
  return value && !isTodo(value) ? value : null;
}

export function Projects() {
  const { t } = useLang();
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="rounded-section section-x relative z-20 -mt-10 bg-bg pb-24 pt-20 sm:-mt-12 sm:pt-24 md:-mt-14 md:pt-32"
    >
      <SectionHeading id="projects-title" className="mb-12 md:mb-20">
        {t(projectsHeading)}
      </SectionHeading>

      <div ref={stackRef} className="relative mx-auto max-w-[1400px]">
        {featuredProjects.map((p, i) => (
          <StackingCard key={p.slug} index={i} total={featuredProjects.length} progress={scrollYProgress}>
            <FeaturedCard project={p} index={i} />
          </StackingCard>
        ))}
      </div>

      <div className="mx-auto mt-24 max-w-[1400px] md:mt-32">
        <FadeIn as="h3" y={30} className="hero-heading text-center font-black uppercase leading-none tracking-tight" >
          <span style={{ fontSize: "clamp(2.2rem, 6vw, 80px)" }}>{t(moreProjectsHeading)}</span>
        </FadeIn>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((p, i) => (
            <FadeIn as="li" key={p.slug} delay={(i % 3) * 0.08} className="h-full">
              <CompactCard project={p} />
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FeaturedCard({ project: p, index }: { project: FeaturedProject; index: number }) {
  const { t } = useLang();
  const live = link(p.live);
  const github = link(p.github);
  const [img1, img2, img3] = p.images;
  const hiddenChips = Math.max(0, p.stack.length - MOBILE_CHIP_LIMIT);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
      <div className="flex min-w-0 flex-col p-1 sm:p-2">
        <div className="flex items-start gap-4">
          <span
            aria-hidden
            className="hero-heading font-black leading-[0.8]"
            style={{ fontSize: "clamp(2.8rem, 7vw, 110px)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex min-w-0 flex-col gap-2 pt-1">
            <TypeLabel type={p.type} />
            {p.context && <p className="text-xs text-muted sm:text-sm">{t(p.context)}</p>}
          </div>
        </div>
        <h3 className="mt-4 font-semibold uppercase leading-tight text-ink" style={{ fontSize: "clamp(1.4rem, 3vw, 2.6rem)" }}>
          {p.name}
        </h3>
        {p.subtitle && <p className="accent-text mt-1 text-sm font-normal sm:text-base">{p.subtitle}</p>}
        <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-ink/75 sm:text-[0.95rem] lg:line-clamp-none">
          {t(p.description)}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5 sm:gap-2" aria-label="Technologies">
          {p.stack.map((s, si) => (
            <li key={s} className={si >= MOBILE_CHIP_LIMIT ? "hidden sm:block" : undefined}>
              <TechChip name={s} />
            </li>
          ))}
          {hiddenChips > 0 && (
            <li className="sm:hidden">
              <TechChip name={`+${hiddenChips}`} />
            </li>
          )}
        </ul>
        {(live || github) && (
          <div className="mt-5 flex flex-wrap gap-3 lg:mt-auto lg:pt-6">
            {live && (
              <GhostButton href={live} icon={<ArrowUpRight className="h-4 w-4" />} srText={`(${p.name})`}>
                {t(ui.liveProject)}
              </GhostButton>
            )}
            {github && (
              <GhostButton href={github} icon={<Github className="h-4 w-4" />} srText={t(ui.repoOf(p.name))}>
                {t(ui.github)}
              </GhostButton>
            )}
          </div>
        )}
      </div>

      {/* Image grid: 40% two stacked / 60% one tall */}
      <div className="grid grid-cols-[2fr_3fr] gap-2 sm:gap-3">
        <div className="flex flex-col gap-2 sm:gap-3">
          <ImageSlot
            src={img1.src}
            alt={t(img1.alt)}
            label={slotLabel(p.name, 1, img1.src)}
            shortLabel={img1.src.split("/").pop()}
            dims={img1.dims}
            rounded="rounded-[20px] sm:rounded-[32px] md:rounded-[40px]"
            className="h-[clamp(70px,13vw,190px)]"
          />
          <ImageSlot
            src={img2.src}
            alt={t(img2.alt)}
            label={slotLabel(p.name, 2, img2.src)}
            shortLabel={img2.src.split("/").pop()}
            dims={img2.dims}
            rounded="rounded-[20px] sm:rounded-[32px] md:rounded-[40px]"
            className="h-[clamp(90px,17vw,250px)]"
          />
        </div>
        <ImageSlot
          src={img3.src}
          alt={t(img3.alt)}
          label={slotLabel(p.name, 3, img3.src)}
          shortLabel={img3.src.split("/").pop()}
          dims={img3.dims}
          rounded="rounded-[20px] sm:rounded-[32px] md:rounded-[40px]"
          className="h-full min-h-[168px]"
        />
      </div>
    </div>
  );
}

function CompactCard({ project: p }: { project: Project }) {
  const { t } = useLang();
  const github = link(p.github);
  const live = link(p.live);
  return (
    <article className="card group relative flex h-full flex-col rounded-3xl p-6 transition-colors duration-300 hover:border-ink/30">
      {p.image && (
        <ImageSlot
          src={p.image.src}
          alt={t(p.image.alt)}
          ratio={p.image.ratio}
          label={slotLabel(p.name, 1, p.image.src)}
          shortLabel={p.image.src.split("/").pop()}
          dims={p.image.dims}
          rounded="rounded-2xl"
          className="mb-5 border border-line"
        />
      )}
      <div className="flex min-h-[28px] items-center justify-between gap-3">
        <TypeLabel type={p.type} />
        <div className="ml-auto flex gap-2">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line p-2 text-ink transition hover:bg-ink/10"
            >
              <Github aria-hidden className="h-4 w-4" />
              <span className="sr-only">GitHub {t(ui.repoOf(p.name))}</span>
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line p-2 text-ink transition hover:bg-ink/10"
            >
              <ArrowUpRight aria-hidden className="h-4 w-4" />
              <span className="sr-only">{t(ui.liveProject)} ({p.name})</span>
            </a>
          )}
        </div>
      </div>
      <h4 className="mt-4 text-lg font-medium leading-snug text-ink">{p.name}</h4>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">{t(p.description)}</p>
      {p.stack.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Technologies">
          {p.stack.map((s) => (
            <li key={s}>
              <TechChip name={s} />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
