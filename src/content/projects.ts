import { assets } from "./assets";
import type { FeaturedProject, ImageRef, L10n, Project } from "./types";

export const projectsHeading: L10n = { en: "Projects", fr: "Projets" };
export const moreProjectsHeading: L10n = { en: "More projects", fr: "Autres projets" };

/** Single cover image of a compact project card: /public/projects/{slug}.webp. */
function cover(slug: string, en: string, fr: string): ImageRef {
  return { src: `/projects/${slug}.webp`, alt: { en, fr }, ratio: "16/9", dims: "1600 × 900" };
}

/**
 * Builds the 3 image slots of a featured project.
 * Files: /public/projects/{slug}-1.webp, -2.webp, -3.webp.
 */
function slots(slug: string, name: string): [ImageRef, ImageRef, ImageRef] {
  const alt = (n: number): L10n => ({
    en: `${name}: screenshot ${n}`,
    fr: `${name} : capture ${n}`,
  });
  return [
    { src: `/projects/${slug}-1.webp`, alt: alt(1), ratio: "3/2", dims: "1600 × 1067" },
    { src: `/projects/${slug}-2.webp`, alt: alt(2), ratio: "4/3", dims: "1600 × 1200" },
    { src: `/projects/${slug}-3.webp`, alt: alt(3), ratio: "4/5", dims: "1200 × 1500" },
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
      "EF Core",
      "SignalR",
      "Firebase",
      "Stripe",
      "Leaflet",
      "OpenStreetMap",
      "xUnit",
      "Cypress",
      "Docker",
      "GitHub Actions",
    ],
    github: "https://github.com/Ra7mani/ParkLink_Solution",
    images: slots("parklink", "ParkLink"),
    asset: assets.phoneFlutter,
  },
  {
    slug: "smartcv",
    name: "SmartCV",
    subtitle: "AI-Powered CV Analysis & Job Matching",
    type: "academic",
    context: { en: "Integration project (4IA)", fr: "Projet d’intégration (4IA)" },
    description: {
      en: "Platform that analyzes CVs and matches them with job offers: a candidate space (CV upload and analysis, ranked offers, skill gaps, application tracking) and a recruiter space (job offers, candidates ranked by compatibility). The model classifies each CV / offer pair as Good Fit, Potential Fit or No Fit from TF-IDF, LSA and MiniLM embedding similarities plus skill coverage, and is evaluated on CVs and offers unseen during training.",
      fr: "Plateforme qui analyse les CV et les rapproche des offres d’emploi : un espace candidat (dépôt et analyse du CV, offres classées, compétences manquantes, suivi des candidatures) et un espace recruteur (offres, candidats classés par compatibilité). Le modèle classe chaque paire CV / offre en Good Fit, Potential Fit ou No Fit à partir de similarités TF-IDF, LSA et d’embeddings MiniLM et de la couverture des compétences, évalué sur des CV et des offres jamais vus à l’entraînement.",
    },
    stack: [
      "Angular",
      "Supabase",
      "FastAPI",
      "Python",
      "Scikit-learn",
      "Sentence-Transformers",
      "TF-IDF",
      "LSA",
      "Pandas",
      "NumPy",
    ],
    github: "https://github.com/Ra7mani/SmartCV-Project",
    images: slots("smartcv", "SmartCV"),
    asset: assets.neuralOrb,
  },
  {
    slug: "fasila",
    name: "Fasila فسيلة",
    subtitle: "Environmental Tree Planting Platform",
    type: "personal",
    description: {
      en: "Crowdfunding and tree-planting tracking platform that connects donors, organizations and volunteers. A pnpm monorepo with a NestJS API, a Next.js website and a Next.js back office. In progress: the database schema and the authentication module are done.",
      fr: "Plateforme de financement participatif et de suivi des plantations d’arbres qui met en relation donateurs, organisations et bénévoles. Monorepo pnpm avec une API NestJS, un site Next.js et un back-office Next.js. En cours : le schéma de base de données et le module d’authentification sont terminés.",
    },
    stack: ["NestJS", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "PostGIS", "Kysely", "MinIO", "Docker"],
    github: "https://github.com/Ra7mani/FasilaProject",
    images: slots("fasila", "Fasila"),
    asset: assets.treeFasila,
  },
  {
    slug: "byd-ev",
    name: "BYD EV Charging",
    subtitle: "EV Charging Station Management",
    type: "academic",
    description: {
      en: "Management application for electric-vehicle charging stations, built as separate services: an Angular front end, a .NET API gateway, Keycloak authentication and an OCR service that reads vehicle registration certificates (carte grise) with Azure AI Vision.",
      fr: "Application de gestion des stations de recharge pour véhicules électriques, découpée en services : front-end Angular, passerelle API .NET, authentification Keycloak et service OCR qui lit les cartes grises avec Azure AI Vision.",
    },
    stack: [".NET", "Clean Architecture", "Angular", "Keycloak", "Azure AI Vision", "OCR"],
    github: "https://github.com/Ra7mani/BYDChargingUI",
    images: slots("byd-ev", "BYD EV Charging"),
    asset: assets.serverDocker,
  },
  {
    slug: "delivery",
    name: "Delivery Management System",
    subtitle: "Food Delivery Web App",
    type: "academic",
    description: {
      en: "Java web app for food delivery: a customer site (menu, shop with categories, product pages, cart, checkout, reviews) and an admin panel (menu, categories, orders, customers, bills).",
      fr: "Application web Java de livraison de repas : un site client (menu, boutique par catégories, fiches produit, panier, commande, avis) et un espace d’administration (menu, catégories, commandes, clients, factures).",
    },
    stack: ["Java", "JSP", "Servlets", "JDBC", "MySQL"],
    github: "https://github.com/Ra7mani/Delivery-Project",
    images: slots("delivery", "Delivery Management System"),
  },
];

/** Remaining 10 projects from the profile (15 total, 5 featured above). */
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
    github: { todo: "Hotel Booking: no repository found" },
    image: cover("hotel-booking", "Hotel Booking Platform: home page", "Hotel Booking Platform : page d’accueil"),
  },
  {
    slug: "house-price",
    name: "HousePricePrediction",
    type: { todo: "Label HousePricePrediction" },
    description: {
      en: "Predicts house prices from features such as bedrooms, bathrooms, living area and zip code. Compares Linear, Lasso and Ridge regression; the Ridge model is served through a Flask form.",
      fr: "Prédit le prix d’un logement à partir de caractéristiques comme les chambres, salles de bain, superficie et code postal. Compare les régressions linéaire, Lasso et Ridge ; le modèle Ridge est servi via un formulaire Flask.",
    },
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Flask", "HTML", "CSS"],
    github: "https://github.com/Ra7mani/HousePricePrediction",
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
      en: "Churn prediction on 7,032 telecom customers, comparing Logistic Regression, Random Forest and Gradient Boosting. The tuned Gradient Boosting model reaches 0.88 recall and 0.927 AUC on a 1,407-customer test set.",
      fr: "Prédiction du désabonnement sur 7 032 clients télécom, en comparant régression logistique, Random Forest et Gradient Boosting. Le Gradient Boosting optimisé atteint un rappel de 0,88 et une AUC de 0,927 sur un jeu de test de 1 407 clients.",
    },
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    github: "https://github.com/Ra7mani/TelecomChurnPrediction",
    image: cover("telecom-churn", "TelecomChurnPrediction: model results chart", "TelecomChurnPrediction : graphique des résultats des modèles"),
  },
  {
    slug: "laundry",
    name: "Laundry Management System",
    type: { todo: "Label Laundry Management System" },
    description: {
      en: "Laundry management: customer orders, machine scheduling and availability, payments and operations tracking.",
      fr: "Gestion d’une blanchisserie : commandes clients, planification et disponibilité des machines, paiements et suivi des opérations.",
    },
    stack: [".NET Core", "Angular", "SQL Server", "EF Core", "JWT", "RBAC"],
    github: "https://github.com/Ra7mani/GestionLaverie",
  },
  {
    slug: "krm",
    name: "KRM: Event Management & Booking",
    type: "academic",
    description: {
      en: "Event management and ticket booking platform with reservations, payments and user profiles.",
      fr: "Plateforme de gestion d’événements et de réservation de billets avec réservations, paiements et profils utilisateurs.",
    },
    stack: [".NET Core", "Angular", "Bootstrap", "MySQL", "JWT"],
    github: "https://github.com/Ra7mani/KRM-EVENT",
    image: cover("krm", "KRM: event listing page", "KRM : page des événements"),
  },
  {
    slug: "aalouchy",
    name: "Aalouchy: Sheep Marketplace",
    type: { todo: "Label Aalouchy" },
    description: {
      en: "Marketplace for selling sheep, with listings, stock, orders and sales management.",
      fr: "Marketplace de vente de moutons avec gestion des annonces, du stock, des commandes et des ventes.",
    },
    stack: ["Spring Boot", "Spring Security", "JWT", "Angular", "MySQL"],
    github: "https://github.com/Ra7mani/3alouchi-project",
    image: cover("aalouchy", "Aalouchy: shop home page", "Aalouchy : page d’accueil de la boutique"),
  },
  {
    slug: "maisontacos",
    name: "MaisonTacos Gabès",
    type: "professional",
    description: {
      en: "Flutter order app for a restaurant: taco configuration, cart, orders and order history, stock and statistics screens, with a local SQLite database.",
      fr: "Application Flutter de commande pour un restaurant : configuration des tacos, panier, commandes et historique, écrans de stock et de statistiques, avec une base SQLite locale.",
    },
    stack: ["Flutter", "Dart", "Provider", "SQLite"],
    github: "https://github.com/Ra7mani/MaisonTacosApp",
    image: cover("maisontacos", "MaisonTacos Gabès: configuration, home and history screens", "MaisonTacos Gabès : écrans de configuration, d’accueil et d’historique"),
  },
  {
    slug: "corntime",
    name: "CornTime: Cinema Booking",
    type: "academic",
    description: {
      en: "Cinema booking web app to browse films and showtimes and book seats, with an EasyAdmin back office for cinemas, halls, films, showtimes and reservations.",
      fr: "Application web de réservation de cinéma : films, séances et réservation de places, avec un back-office EasyAdmin pour les cinémas, salles, films, séances et réservations.",
    },
    stack: ["Symfony", "PHP", "Doctrine", "Twig", "EasyAdmin"],
    github: "https://github.com/Ra7mani/CornTime",
    image: cover("corntime", "CornTime: film catalogue page", "CornTime : catalogue des films"),
  },
  {
    slug: "designet-lms",
    name: "Designet LMS",
    type: "professional",
    description: {
      en: "Learning management system with separate spaces for students, instructors and administrators: courses, chapters and lessons, quizzes, certificates, forum and messaging, payments.",
      fr: "Plateforme de gestion de l’apprentissage avec des espaces étudiants, formateurs et administrateurs : cours, chapitres et leçons, quiz, certificats, forum et messagerie, paiements.",
    },
    stack: ["Laravel", "PHP", "Livewire", "Fortify"],
    github: "https://github.com/Ra7mani/Designet-LMS",
    image: cover("designet-lms", "Designet LMS: landing page", "Designet LMS : page d’accueil"),
  },
];
