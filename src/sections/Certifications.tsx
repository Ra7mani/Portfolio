import { Award, Maximize2 } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { FadeIn } from "../components/FadeIn";
import { ImageSlot } from "../components/ImageSlot";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { SectionHeading } from "../components/SectionHeading";
import { certGroups, certifications, certificationsHeading } from "../content/certifications";
import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";

const placeholderLabel = (image: string, name: string) =>
  `Certificate: ${name}, drop file at /public${image}`;

export function Certifications() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Flat list in display order, so the lightbox can navigate across groups.
  const ordered = useMemo(
    () => certGroups.flatMap((g) => certifications.filter((c) => c.group === g.id)),
    [],
  );
  const items: LightboxItem[] = useMemo(
    () =>
      ordered.map((c) => ({
        src: c.image,
        alt: `${c.name}${c.issuer ? ` (${c.issuer})` : ""} certificate`,
        title: c.name,
        subtitle: c.issuer,
        placeholderLabel: placeholderLabel(c.image, c.name),
      })),
    [ordered],
  );
  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="rounded-section section-x relative z-40 -mt-10 border-t border-line bg-bg pb-32 pt-20 sm:-mt-12 sm:pt-24 md:-mt-14 md:pt-32"
    >
      <SectionHeading id="certifications-title" className="mb-14 md:mb-20">
        {t(certificationsHeading)}
      </SectionHeading>

      <div className="mx-auto max-w-6xl space-y-14 md:space-y-20">
        {certGroups.map((group) => {
          const certs = ordered.filter((c) => c.group === group.id);
          return (
            <div key={group.id}>
              <FadeIn y={16} className="mb-6 flex items-center gap-3">
                <Award aria-hidden className="h-5 w-5 text-cyan" strokeWidth={1.5} />
                <h3 className="text-lg font-medium uppercase tracking-widest text-ink sm:text-xl">{t(group.label)}</h3>
                <span className="text-sm text-ink/40">({certs.length})</span>
                <span aria-hidden className="ml-2 h-px flex-1 bg-line" />
              </FadeIn>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certs.map((c, i) => {
                  const flatIndex = ordered.indexOf(c);
                  return (
                    <FadeIn as="li" key={c.slug} delay={(i % 3) * 0.08}>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(flatIndex)}
                        aria-label={`${t(ui.viewCertificate)}: ${c.name}`}
                        className="card group flex w-full flex-col rounded-3xl p-3 text-left transition-colors duration-300 hover:border-ink/30"
                      >
                        <div className="relative w-full">
                          <ImageSlot
                            src={c.image}
                            alt={`${c.name} certificate`}
                            ratio="1.414/1"
                            label={placeholderLabel(c.image, c.name)}
                            dims="2000 × 1414"
                            rounded="rounded-2xl"
                          />
                          <span className="absolute right-3 top-3 rounded-full bg-bg/70 p-2 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                            <Maximize2 aria-hidden className="h-4 w-4" />
                          </span>
                        </div>
                        <div className="px-2 pb-2 pt-4">
                          <p className="font-medium leading-snug text-ink">{c.name}</p>
                          {c.issuer && <p className="mt-0.5 text-sm text-muted">{c.issuer}</p>}
                        </div>
                      </button>
                    </FadeIn>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <Lightbox
        items={items}
        index={openIndex}
        onClose={close}
        onIndexChange={setOpenIndex}
        closeLabel={t(ui.close)}
      />
    </section>
  );
}
