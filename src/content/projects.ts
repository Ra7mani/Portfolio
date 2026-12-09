import { assets } from "./assets";
import type { FeaturedProject, ImageRef, L10n, Project } from "./types";

export const projectsHeading: L10n = { en: "Projects", fr: "Projets" };
export const moreProjectsHeading: L10n = { en: "More projects", fr: "Autres projets" };

/**
 * Builds the 3 image slots of a featured project.
 * Drop files at /public/projects/{slug}-1.png, -2.png, -3.png to replace the placeholders.
 */
function slots(slug: string, name: string): [ImageRef, ImageRef, ImageRef] {
  const alt = (n: number): L10n => ({
    en: `${name}: screenshot ${n}`,
    fr: `${name} : capture ${n}`,
  });
  return [
    { src: `/projects/${slug}-1.png`, alt: alt(1), ratio: "3/2", dims: "1200 × 800" },
    { src: `/projects/${slug}-2.png`, alt: alt(2), ratio: "4/3", dims: "1200 × 900" },
    { src: `/projects/${slug}-3.png`, alt: alt(3), ratio: "4/5", dims: "1200 × 1500" },
  ];
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "parklink",
    name: "ParkLink",
    subtitle: "Parking Reservation & Payment Platform",
    type: "professional",
    context: {
      en: "End-of-studies project · SECA, Sousse · Feb–Jun 2025",
      fr: "Projet de fin d’études · SECA, Sousse · févr.–juin 2025",
    },
    description: {
      en: "Web and mobile platform to book and pay for parking spaces, with a Clean Architecture .NET backend, an Angular web app, a Flutter mobile app, real-time updates, online payment and map-based search.",
      fr: "Plateforme web et mobile de réservation et de paiement de parkings : backend .NET en Clean Architecture, application web Angular, application mobile Flutter, mises à jour en temps réel, paiement en ligne et recherche sur carte.",
    },
    stack: [
      ".NET Core",
      "Angular",
      "Flutter",
      "MySQL",
      "Clean Architecture",
      "JWT",
      "ASP.NET Identity",
      "SignalR",
      "Stripe",
      "Leaflet",
      "OpenStreetMap",
      "xUnit",
      "Cypress",
      "Docker",
      "GitHub Actions",
    ],
    live: { todo: "ParkLink live URL (if public)" },
    github: { todo: "ParkLink GitHub URL (if public)" },
    images: slots("parklink", "ParkLink"),
    asset: assets.phoneFlutter,
  },
  {
    slug: "smartcv",
    name: "SmartCV",
    subtitle: "AI-Powered CV Analysis & Job Matching",
    type: "academic-personal",
    description: {
      en: "Intelligent platform to analyze CVs, score how well they match job offers and generate CVs. I explored and preprocessed a CV / job-offer dataset, built TF-IDF features reduced with Truncated SVD / LSA, then trained and compared classifiers that sort matches into No Fit, Potential Fit and Good Fit.",
      fr: "Plateforme intelligente d’analyse de CV, d’évaluation de leur compatibilité avec des offres d’emploi et de génération de CV. J’ai exploré et prétraité un dataset de CV et d’offres, construit une représentation TF-IDF réduite par Truncated SVD / LSA, puis entraîné et comparé des modèles qui classent en No Fit, Potential Fit et Good Fit.",
    },
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "TF-IDF", "Truncated SVD", "Machine Learning"],
    live: { todo: "SmartCV live URL (if any)" },
    github: { todo: "SmartCV GitHub URL" },
    images: slots("smartcv", "SmartCV"),
    asset: assets.neuralOrb,
  },
  {
    slug: "fasila",
    name: "Fasila فسيلة",
    subtitle: "Environmental Tree Planting Platform",
    type: "personal",
    description: {
      en: "Crowdfunding and tree-planting tracking platform that connects donors, organizations and volunteers to support environmental actions and follow each plantation on a map.",
      fr: "Plateforme de financement participatif et de suivi des plantations d’arbres qui met en relation donateurs, organisations et bénévoles pour soutenir des actions environnementales et suivre les plantations sur carte.",
    },
    stack: [
      "NestJS",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
      "PostGIS",
      "Leaflet",
      "OpenStreetMap",
    ],
    live: { todo: "Fasila live URL (if any)" },
    github: { todo: "Fasila GitHub URL" },
    images: slots("fasila", "Fasila"),
    asset: assets.treeFasila,
  },
  {
    slug: "byd-ev",
    name: "BYD EV Charging",
    subtitle: "EV Charging Station Management",
    type: { todo: "Label BYD EV Charging as professional, academic or personal" },
    description: {
      en: "Management application for electric-vehicle charging stations, covering the business features and integrating an OCR system to read licence plates.",
      fr: "Application de gestion des stations de recharge pour véhicules électriques, couvrant les fonctionnalités métier et intégrant un système OCR de lecture des plaques d’immatriculation.",
    },
    stack: [".NET Core", "Clean Architecture", "Angular", "Keycloak", "OCR"],
    live: { todo: "BYD EV live URL (if any)" },
    github: { todo: "BYD EV GitHub URL (if public)" },
    images: slots("byd-ev", "BYD EV Charging"),
    asset: assets.serverDocker,
  },
];

/** Remaining 11 projects from the profile (15 total). */
export const moreProjects: Project[] = [
  {
    slug: "hotel-booking",
    name: "Hotel Booking Platform",
    type: "professional",
    description: {
      en: "Hotel booking web platform built during my internship at ItGate.",
      fr: "Plateforme web de réservation hôtelière réalisée pendant mon stage chez ItGate.",
    },
    stack: ["Spring Boot", "Angular", "REST API"],
  },
  {
    slug: "house-price",
    name: "HousePricePrediction",
    type: { todo: "Label HousePricePrediction" },
    description: {
      en: "Predicts house prices from features such as bedrooms, bathrooms, living area and zip code.",
      fr: "Prédit le prix d’un logement à partir de caractéristiques comme les chambres, salles de bain, superficie et code postal.",
    },
    stack: ["Python", "Pandas", "Scikit-learn", "Flask", "HTML", "CSS"],
    github: { todo: "HousePricePrediction GitHub URL" },
  },
  {
    slug: "fifa21-eda",
    name: "FIFA 21: Exploratory Data Analysis",
    type: { todo: "Label FIFA 21 EDA" },
    description: {
      en: "Cleaning, statistical analysis and visualization of a FIFA 21 player dataset: market value, age, potential and positions, and potentially undervalued players.",
      fr: "Nettoyage, analyse statistique et visualisation d’un dataset de joueurs FIFA 21 : valeur marchande, âge, potentiel, postes et joueurs potentiellement sous-évalués.",
    },
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Plotly"],
    github: { todo: "FIFA 21 EDA GitHub URL" },
  },
  {
    slug: "telecom-churn",
    name: "TelecomChurnPrediction",
    type: { todo: "Label TelecomChurnPrediction" },
    description: {
      en: "Customer churn prediction for the telecommunications sector. Details on GitHub.",
      fr: "Prédiction du désabonnement des clients dans les télécommunications. Détails sur GitHub.",
    },
    // TODO: add the stack once confirmed from the repository.
    stack: [],
    github: "https://github.com/Ra7mani/TelecomChurnPrediction",
  },
  {
    slug: "laundry",
    name: "Laundry Management System",
    type: { todo: "Label Laundry Management System" },
    description: {
      en: "Laundry management: customer orders, machine scheduling and availability, payments and operations tracking.",
      fr: "Gestion d’une blanchisserie : commandes clients, planification et disponibilité des machines, paiements et suivi des opérations.",
    },
    stack: [".NET Core", "Angular", "SQL Server", "JWT", "RBAC"],
  },
  {
    slug: "krm",
    name: "KRM: Event Management & Booking",
    type: { todo: "Label KRM" },
    description: {
      en: "Event management and ticket booking platform with reservations, payments and user profiles.",
      fr: "Plateforme de gestion d’événements et de réservation de billets avec réservations, paiements et profils utilisateurs.",
    },
    stack: [".NET Core", "Angular", "MySQL", "JWT"],
  },
  {
    slug: "aalouchy",
    name: "Aalouchy: Sheep Marketplace",
    type: { todo: "Label Aalouchy" },
    description: {
      en: "Marketplace for selling sheep, with listings, stock, orders and sales management.",
      fr: "Marketplace de vente de moutons avec gestion des annonces, du stock, des commandes et des ventes.",
    },
    stack: ["ASP.NET", "Angular", "MySQL"],
  },
  {
    slug: "maisontacos",
    name: "MaisonTacos Gabès",
    type: { todo: "Label MaisonTacos Gabès" },
    description: {
      en: "Mobile app built for a restaurant’s digital presence.",
      fr: "Application mobile développée pour la présence digitale d’un restaurant.",
    },
    stack: ["Flutter"],
  },
  {
    slug: "corntime",
    name: "CornTime: Cinema Booking",
    type: { todo: "Label CornTime" },
    description: {
      en: "Cinema booking web app to browse films and showtimes and manage reservations and tickets.",
      fr: "Application web de réservation de cinéma : films, séances, réservations et billets.",
    },
    stack: ["Symfony"],
  },
  {
    slug: "designet-lms",
    name: "Designet LMS",
    type: { todo: "Label Designet LMS" },
    description: {
      en: "Learning management system with separate spaces and roles for students, teachers and administrators.",
      fr: "Plateforme de gestion de l’apprentissage avec des espaces et rôles pour étudiants, enseignants et administrateurs.",
    },
    stack: ["Laravel"],
  },
  {
    slug: "delivery",
    name: "Delivery Management System",
    type: { todo: "Label Delivery Management System" },
    description: {
      en: "Java application for managing delivery operations.",
      fr: "Application Java de gestion des opérations de livraison.",
    },
    stack: ["Java"],
  },
];
