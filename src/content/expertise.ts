import { assets } from "./assets";
import type { L10n, Tech } from "./types";

export interface ExpertiseItem {
  id: string;
  title: L10n;
  description: L10n;
  tech: Tech[];
  asset: string;
}

/**
 * Tech chips use level "used" (default) when the technology appears in a project or
 * internship of the profile, and "studied" when it is only listed as a skill/certification.
 */
export const expertise: ExpertiseItem[] = [
  {
    id: "fullstack",
    title: { en: "Full-Stack Development", fr: "Développement Full-Stack" },
    description: {
      en: "Web applications from database to interface: secure REST APIs, authentication and roles, real-time updates and responsive front-ends, built mainly with .NET and Angular, and also with Spring Boot, NestJS and Next.js.",
      fr: "Applications web de la base de données à l’interface : API REST sécurisées, authentification et rôles, mises à jour en temps réel et interfaces responsives, principalement avec .NET et Angular, mais aussi Spring Boot, NestJS et Next.js.",
    },
    tech: [
      { name: "ASP.NET Core / .NET Core" },
      { name: "C#" },
      { name: "Angular" },
      { name: "TypeScript" },
      { name: "Spring Boot" },
      { name: "NestJS" },
      { name: "Next.js" },
      { name: "Symfony" },
      { name: "Laravel" },
      { name: "Tailwind CSS" },
      { name: "MySQL" },
      { name: "SQL Server" },
      { name: "PostgreSQL" },
      { name: "JWT" },
      { name: "SignalR" },
      { name: "Entity Framework Core", level: "studied" },
      { name: "Bootstrap", level: "studied" },
    ],
    asset: assets.codeCube,
  },
  {
    id: "ai-ml",
    title: {
      en: "Artificial Intelligence & Machine Learning",
      fr: "Intelligence Artificielle & Machine Learning",
    },
    description: {
      en: "Classification models built from raw text: preprocessing, TF-IDF features, dimensionality reduction with Truncated SVD / LSA, then training, evaluating and comparing several ML approaches. Currently deepening Deep Learning, NLP and Generative AI.",
      fr: "Modèles de classification à partir de texte brut : prétraitement, représentation TF-IDF, réduction de dimension avec Truncated SVD / LSA, puis entraînement, évaluation et comparaison de plusieurs approches ML. J’approfondis actuellement le Deep Learning, le NLP et l’IA générative.",
    },
    tech: [
      { name: "Python" },
      { name: "Scikit-learn" },
      { name: "TF-IDF" },
      { name: "Truncated SVD / LSA" },
      { name: "Classification" },
      { name: "OCR" },
      { name: "Deep Learning fundamentals", level: "studied" },
      { name: "NLP fundamentals", level: "studied" },
      { name: "Generative AI", level: "studied" },
    ],
    asset: assets.neuralOrb,
  },
  {
    id: "data",
    title: { en: "Data Science & Analytics", fr: "Data Science & Analyse de données" },
    description: {
      en: "Exploratory data analysis, cleaning and preparation, statistical analysis and visualization to surface trends and relationships in a dataset, plus a price-prediction model served through a Flask app.",
      fr: "Analyse exploratoire, nettoyage et préparation des données, analyse statistique et visualisation pour faire ressortir tendances et relations, ainsi qu’un modèle de prédiction de prix servi via une application Flask.",
    },
    tech: [
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Matplotlib" },
      { name: "Seaborn" },
      { name: "Plotly" },
      { name: "Flask" },
      { name: "EDA" },
      { name: "Feature Engineering", level: "studied" },
    ],
    asset: assets.dataChart,
  },
  {
    id: "mobile",
    title: { en: "Mobile Development", fr: "Développement Mobile" },
    description: {
      en: "Cross-platform mobile apps with Flutter, from the mobile side of the ParkLink parking reservation and payment platform to a restaurant’s mobile app.",
      fr: "Applications mobiles multiplateformes avec Flutter, du volet mobile de la plateforme de réservation et de paiement ParkLink à l’application mobile d’un restaurant.",
    },
    tech: [{ name: "Flutter" }, { name: "Stripe" }, { name: "Leaflet" }, { name: "OpenStreetMap" }],
    asset: assets.phoneFlutter,
  },
  {
    id: "devops",
    title: { en: "DevOps & Software Architecture", fr: "DevOps & Architecture logicielle" },
    description: {
      en: "Clean Architecture, role-based access control and identity management, automated tests and CI/CD pipelines, with deployments on IIS / Windows Server and on Linux with Docker.",
      fr: "Clean Architecture, contrôle d’accès par rôles et gestion des identités, tests automatisés et pipelines CI/CD, avec déploiements sur IIS / Windows Server et sur Linux avec Docker.",
    },
    tech: [
      { name: "Clean Architecture" },
      { name: "RBAC" },
      { name: "ASP.NET Identity" },
      { name: "Keycloak" },
      { name: "Docker" },
      { name: "GitHub Actions" },
      { name: "CI/CD" },
      { name: "xUnit" },
      { name: "Cypress" },
      { name: "IIS" },
      { name: "Linux" },
      { name: "Git" },
      { name: "Nginx", level: "studied" },
    ],
    asset: assets.serverDocker,
  },
];

export const expertiseHeading: L10n = { en: "Expertise", fr: "Expertise" };
