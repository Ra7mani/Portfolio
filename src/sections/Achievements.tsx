import { Leaf, Medal, Trophy, Users } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import {
  achievements,
  achievementsHeading,
  community,
  communityTitle,
  competitionsTitle,
} from "../content/achievements";
import { useLang } from "../lib/i18n";
import { cn } from "../lib/cn";

export function Achievements() {
  const { t } = useLang();
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="rounded-section section-x relative z-30 -mt-10 border-t border-line bg-surface pb-32 pt-20 sm:-mt-12 sm:pt-24 md:-mt-14 md:pt-32"
    >
      <SectionHeading id="achievements-title" className="mb-14 md:mb-20">
        {t(achievementsHeading)}
      </SectionHeading>

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <FadeIn as="h3" y={16} className="eyebrow mb-6 text-ink/60">
            {t(competitionsTitle)}
          </FadeIn>
          <ul className="space-y-3">
            {achievements.map((a, i) => {
              const ranking = a.kind === "ranking";
              const Icon = ranking ? Trophy : Medal;
              return (
                <FadeIn as="li" key={a.id} delay={i * 0.07}>
                  <div
                    className={cn(
                      "relative flex items-start gap-4 overflow-hidden rounded-2xl border p-5 sm:p-6",
                      ranking ? "border-violet-soft/30 bg-bg" : "border-line bg-bg/60",
                    )}
                    style={ranking ? { borderColor: "rgba(165,94,234,0.35)" } : undefined}
                  >
                    {ranking && (
                      <span
                        aria-hidden
                        className="absolute -left-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl"
                        style={{ background: "radial-gradient(circle, var(--violet), transparent 70%)" }}
                      />
                    )}
                    <span
                      className={cn(
                        "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                        ranking ? "border-warm/40 text-warm" : "border-line text-ink/60",
                      )}
                    >
                      <Icon aria-hidden className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div className="relative">
                      <p className={cn("text-base font-medium leading-snug sm:text-lg", ranking ? "text-ink" : "text-ink/80")}>
                        {t(a.label)}
                      </p>
                      {a.detail && <p className="mt-1 text-sm text-muted">{t(a.detail)}</p>}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </ul>
        </div>

        <div>
          <FadeIn as="h3" y={16} className="eyebrow mb-6 text-ink/60">
            {t(communityTitle)}
          </FadeIn>
          <ul className="card divide-y divide-line rounded-3xl px-5 sm:px-6">
            {community.map((c, i) => {
              const Icon = c.id === "env" ? Leaf : Users;
              return (
                <FadeIn as="li" key={c.id} delay={i * 0.07} className="flex items-start gap-4 py-5">
                  <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-cyan" strokeWidth={1.5} />
                  <div>
                    <p className="font-medium leading-snug text-ink">{c.name}</p>
                    <p className="mt-0.5 text-sm text-muted">{t(c.role)}</p>
                  </div>
                </FadeIn>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
