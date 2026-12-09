import { SectionHeading } from "../components/SectionHeading";
import { Timeline } from "../components/Timeline";
import { journey, journeyHeading } from "../content/journey";
import { useLang } from "../lib/i18n";

export function Journey() {
  const { t } = useLang();
  return (
    <section id="journey" aria-labelledby="journey-title" className="section-x relative z-20 bg-bg pb-32 pt-8 md:pb-40">
      <SectionHeading id="journey-title" className="mb-16 md:mb-24">
        {t(journeyHeading)}
      </SectionHeading>
      <Timeline items={journey} />
    </section>
  );
}
