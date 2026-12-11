import type { L10n } from "./types";

export const hero = {
  greeting: { en: "Hi, I’m Mohamed", fr: "Moi, c’est Mohamed" } satisfies L10n,
  tagline: {
    en: "AI & Data Science Engineering student | Software Engineer & Full-Stack Developer",
    fr: "Élève ingénieur en IA & Data Science | Software Engineer & Développeur Full-Stack",
  } satisfies L10n,
  bottomLine: {
    en: "Building intelligent & scalable systems",
    fr: "Je construis des systèmes intelligents et évolutifs",
  } satisfies L10n,
  /** Facts taken from the profile (see docs/profile.txt). */
  chips: [
    { en: "IEEE Xtreme: Top 40 worldwide", fr: "IEEE Xtreme : Top 40 mondial" },
    // Profile section 4 lists exactly 15 projects.
    { en: "15 projects", fr: "15 projets" },
    { en: "Open to internships & jobs", fr: "Ouvert aux stages & emplois" },
  ] satisfies L10n[],
};
