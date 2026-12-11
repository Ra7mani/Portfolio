import type { L10n, MaybeTodo } from "./types";

export const about = {
  heading: { en: "About me", fr: "À propos" } satisfies L10n,
  paragraph: {
    en: "I’m an AI & Data Science engineering student with a software engineering background. I started by building complete web, mobile and backend applications with .NET, Angular and Flutter, and I now add machine learning and data science to that foundation. My goal is to become an AI / Machine Learning Engineer who designs reliable, scalable products and integrates intelligent features into them.",
    fr: "Je suis élève ingénieur en IA & Data Science avec une formation en développement logiciel. J’ai commencé par concevoir des applications web, mobiles et backend complètes avec .NET, Angular et Flutter, et j’ajoute aujourd’hui le Machine Learning et la Data Science à cette base. Mon objectif : devenir AI / Machine Learning Engineer et concevoir des produits fiables et évolutifs qui intègrent des solutions intelligentes.",
  } satisfies L10n,
};

export interface AboutCard {
  id: "education" | "focus" | "goals" | "mobility";
  title: L10n;
  lines: L10n[];
}

/** Name of the engineering school. Not in the profile yet. */
export const engineeringSchool: MaybeTodo<string> = {
  todo: "Add the name of your engineering school",
};

export const aboutCards: AboutCard[] = [
  {
    id: "education",
    title: { en: "Education", fr: "Formation" },
    lines: [
      {
        en: "Engineering Cycle, Artificial Intelligence & Data Science (current)",
        fr: "Cycle ingénieur, Intelligence Artificielle & Data Science (en cours)",
      },
      {
        en: "Bachelor in Computer Technologies, Information Systems Development (DSI), ISET Mahdia, 2022–2025",
        fr: "Licence Technologies de l’Informatique, Développement des Systèmes d’Information (DSI), ISET Mahdia, 2022–2025",
      },
    ],
  },
  {
    id: "focus",
    title: { en: "Focus", fr: "Domaines" },
    lines: [
      {
        en: "Machine Learning, Data Science, NLP and Generative AI",
        fr: "Machine Learning, Data Science, NLP et IA générative",
      },
      {
        en: "Full-stack applications with .NET & Angular",
        fr: "Applications full-stack avec .NET & Angular",
      },
    ],
  },
  {
    id: "goals",
    title: { en: "Goals", fr: "Objectifs" },
    lines: [
      {
        en: "Grow into an AI Engineer, ML Engineer or Data Scientist role",
        fr: "Évoluer vers un poste d’AI Engineer, ML Engineer ou Data Scientist",
      },
      {
        en: "Ship AI projects end to end, from data preparation to app integration",
        fr: "Mener des projets d’IA de bout en bout, des données à l’intégration applicative",
      },
    ],
  },
  {
    id: "mobility",
    title: { en: "Mobility", fr: "Mobilité" },
    lines: [
      {
        en: "Open to internships and jobs, including international opportunities",
        fr: "Ouvert aux stages et emplois, y compris à l’international",
      },
    ],
  },
];
