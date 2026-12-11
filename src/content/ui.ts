import type { L10n } from "./types";

/** Short interface strings (navigation, buttons, labels). */
export const ui = {
  nav: {
    about: { en: "About", fr: "À propos" },
    expertise: { en: "Expertise", fr: "Expertise" },
    projects: { en: "Projects", fr: "Projets" },
    journey: { en: "Journey", fr: "Parcours" },
    certifications: { en: "Certifications", fr: "Certifications" },
    contact: { en: "Contact", fr: "Contact" },
    openMenu: { en: "Open menu", fr: "Ouvrir le menu" },
    closeMenu: { en: "Close menu", fr: "Fermer le menu" },
    skip: { en: "Skip to content", fr: "Aller au contenu" },
  },
  contactMe: { en: "Contact Me", fr: "Me contacter" },
  liveProject: { en: "Live Project", fr: "Voir le projet" },
  github: { en: "GitHub", fr: "GitHub" },
  /** Hidden link text that names the repository, for screen readers and search engines. */
  repoOf: (name: string): L10n => ({ en: `repository of ${name}`, fr: `dépôt de ${name}` }),
  langToggle: { en: "Passer en français", fr: "Switch to English" },
  projectTypes: {
    professional: { en: "Professional", fr: "Professionnel" },
    academic: { en: "Academic", fr: "Académique" },
    personal: { en: "Personal", fr: "Personnel" },
    "academic-personal": { en: "Academic / Personal", fr: "Académique / Personnel" },
  },
  techLegend: {
    used: { en: "Used in projects", fr: "Utilisé en projet" },
    studied: { en: "Studied / learning", fr: "Étudié / en apprentissage" },
  },
  close: { en: "Close", fr: "Fermer" },
  viewCertificate: { en: "View certificate", fr: "Voir le certificat" },
  backToTop: { en: "Back to top", fr: "Retour en haut" },
  portraitHint: { en: "Hover or tap to switch to 3D", fr: "Survolez ou touchez pour la version 3D" },
} satisfies Record<string, unknown>;

export type UiKey = keyof typeof ui;
export type { L10n };
