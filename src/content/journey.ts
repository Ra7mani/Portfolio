import type { L10n, MaybeTodo } from "./types";
import { engineeringSchool } from "./about";

export interface JourneyItem {
  id: string;
  kind: "education" | "work";
  period: L10n;
  title: L10n;
  org: MaybeTodo<string>;
  place?: string;
  bullets: L10n[];
}

export const journeyHeading: L10n = { en: "Journey", fr: "Parcours" };

export const journey: JourneyItem[] = [
  {
    id: "engineering",
    kind: "education",
    period: { en: "Current", fr: "En cours" },
    title: {
      en: "Engineering Cycle, Artificial Intelligence & Data Science",
      fr: "Cycle ingénieur, Intelligence Artificielle & Data Science",
    },
    org: engineeringSchool,
    bullets: [
      {
        en: "Machine Learning, Deep Learning, Data Science, NLP and Generative AI.",
        fr: "Machine Learning, Deep Learning, Data Science, NLP et IA générative.",
      },
      {
        en: "Data analysis and visualization, and building AI-based solutions.",
        fr: "Analyse et visualisation des données, développement de solutions basées sur l’IA.",
      },
    ],
  },
  {
    id: "seca",
    kind: "work",
    period: { en: "Feb 2025 – Jun 2025", fr: "Févr. 2025 – juin 2025" },
    title: { en: "End-of-studies internship", fr: "Stage de fin d’études" },
    org: "SECA",
    place: "Sousse",
    bullets: [
      {
        en: "Contributed to the design and development of ParkLink, a web and mobile parking reservation and payment platform.",
        fr: "Participation à la conception et au développement de ParkLink, plateforme web et mobile de réservation et de paiement de parkings.",
      },
      {
        en: "ASP.NET Core backend in Clean Architecture with secure REST APIs, ASP.NET Identity + JWT roles and SignalR real-time updates; Angular web app and Flutter mobile app on MySQL.",
        fr: "Backend ASP.NET Core en Clean Architecture avec API REST sécurisées, rôles via ASP.NET Identity + JWT et temps réel avec SignalR ; web en Angular, mobile en Flutter, base MySQL.",
      },
      {
        en: "Tests with xUnit and Cypress, CI/CD with GitHub Actions, deployment on IIS / Windows Server and on Linux with Docker.",
        fr: "Tests avec xUnit et Cypress, CI/CD avec GitHub Actions, déploiement sur IIS / Windows Server et sur Linux avec Docker.",
      },
    ],
  },
  {
    id: "iset",
    kind: "education",
    period: { en: "2022 – 2025", fr: "2022 – 2025" },
    title: {
      en: "Bachelor in Computer Technologies, Information Systems Development (DSI)",
      fr: "Licence Technologies de l’Informatique, Développement des Systèmes d’Information (DSI)",
    },
    org: "ISET Mahdia",
    place: "Mahdia",
    bullets: [
      {
        en: "Software development, object-oriented programming, web and mobile development.",
        fr: "Développement logiciel, programmation orientée objet, développement web et mobile.",
      },
      {
        en: "Databases, software engineering, information-system design and architecture.",
        fr: "Bases de données, génie logiciel, conception et architecture des systèmes d’information.",
      },
    ],
  },
  {
    id: "itgate",
    kind: "work",
    period: { en: "Jan 2024 – Feb 2024", fr: "Janv. 2024 – févr. 2024" },
    title: { en: "Advanced internship", fr: "Stage de perfectionnement" },
    org: "ItGate",
    place: "Sousse",
    bullets: [
      {
        en: "Designed and developed a hotel booking and digital presence platform with Spring Boot and Angular.",
        fr: "Conception et développement d’une plateforme de réservation hôtelière et de présence digitale avec Spring Boot et Angular.",
      },
      {
        en: "Hotel management and listings, customer reviews, booking forms and admin dashboards.",
        fr: "Gestion et affichage des hôtels, avis clients, formulaires de réservation et tableaux de bord administrateur.",
      },
      {
        en: "Secure REST APIs, authentication, form validation, responsive interface and modular architecture.",
        fr: "API REST sécurisées, authentification, validation des formulaires, interface responsive et architecture modulaire.",
      },
    ],
  },
  {
    id: "timab",
    kind: "work",
    period: { en: "Jan 2023 – Feb 2023", fr: "Janv. 2023 – févr. 2023" },
    title: { en: "Introductory internship", fr: "Stage d’initiation" },
    org: "TIMAB Tunisie",
    place: "Port de Gabès",
    bullets: [
      {
        en: "First immersion in a professional environment: discovered how a company and its IT environment operate.",
        fr: "Première immersion en entreprise : découverte du fonctionnement d’une entreprise et de son environnement informatique.",
      },
    ],
  },
  {
    id: "bac",
    kind: "education",
    period: { en: "High school", fr: "Lycée" },
    title: { en: "Baccalaureate in Computer Science", fr: "Baccalauréat Informatique" },
    org: "Lycée Cité Amal",
    place: "Gabès",
    bullets: [],
  },
];
