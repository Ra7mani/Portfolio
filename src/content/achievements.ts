import type { L10n } from "./types";

export type AchievementKind = "ranking" | "participation";

export interface Achievement {
  id: string;
  /** Exact wording, as required by the profile. */
  label: L10n;
  detail?: L10n;
  kind: AchievementKind;
}

export const achievementsHeading: L10n = { en: "Achievements", fr: "Distinctions" };
export const competitionsTitle: L10n = { en: "Competitions & hackathons", fr: "Compétitions & hackathons" };
export const communityTitle: L10n = { en: "Community & volunteering", fr: "Vie associative & bénévolat" };

export const achievements: Achievement[] = [
  {
    id: "ieee-18",
    label: { en: "IEEE Xtreme 18.0: Top 40 worldwide", fr: "IEEE Xtreme 18.0 : Top 40 mondial" },
    detail: {
      en: "International programming and problem-solving competition.",
      fr: "Compétition internationale de programmation et de résolution de problèmes.",
    },
    kind: "ranking",
  },
  {
    id: "ieee-20",
    label: {
      en: "IEEE Xtreme 20.0: 2nd regional, Top 10 Tunisia",
      fr: "IEEE Xtreme 20.0 : 2ᵉ au niveau régional, Top 10 Tunisie",
    },
    kind: "ranking",
  },
  {
    id: "odc",
    label: {
      en: "Orange Digital Center Hackathon: Top 10 Tunisia",
      fr: "Orange Digital Center Hackathon : Top 10 Tunisie",
    },
    kind: "ranking",
  },
  {
    id: "nuit-info",
    label: {
      en: "Nuit de l'Info: participant (several years)",
      fr: "Nuit de l'Info : participant (plusieurs années)",
    },
    kind: "participation",
  },
  {
    id: "liltech",
    label: { en: "LilTech: participant", fr: "LilTech : participant" },
    detail: { en: "Hackathon, EPI × ISITCom.", fr: "Hackathon, EPI × ISITCom." },
    kind: "participation",
  },
];

export interface CommunityItem {
  id: string;
  name: string;
  role: L10n;
}

export const community: CommunityItem[] = [
  {
    id: "gdg",
    name: "Google Developer Groups: Campus EPI",
    role: { en: "Member (current year)", fr: "Membre (année en cours)" },
  },
  {
    id: "pingo",
    name: "PINGO Club: ISET Mahdia",
    role: { en: "Board member", fr: "Membre du bureau" },
  },
  {
    id: "tpl",
    name: "TPL Club: ISET Mahdia",
    role: { en: "Member", fr: "Membre" },
  },
  {
    id: "env",
    name: "Environmental volunteering",
    role: {
      en: "Tree-planting activities and environmental awareness",
      fr: "Plantation d’arbres et sensibilisation à l’environnement",
    },
  },
  {
    id: "kodekloud-vol",
    name: "KodeKloud",
    role: { en: "Volunteering", fr: "Bénévolat" },
  },
];
