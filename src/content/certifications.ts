import type { L10n } from "./types";

export type CertGroup = "ai-data" | "cloud-devops" | "dev-db" | "network-security";

export interface Certification {
  slug: string;
  name: string;
  /** Issuer as written in the profile. Undefined when the profile does not name one. */
  issuer?: string;
  group: CertGroup;
  /** Drop the image at this path to replace the placeholder. */
  image: string;
}

export const certificationsHeading: L10n = { en: "Certifications", fr: "Certifications" };

export const certGroups: { id: CertGroup; label: L10n }[] = [
  { id: "ai-data", label: { en: "AI & Data", fr: "IA & Données" } },
  { id: "cloud-devops", label: { en: "Cloud & DevOps", fr: "Cloud & DevOps" } },
  { id: "dev-db", label: { en: "Dev & Databases", fr: "Dev & Bases de données" } },
  { id: "network-security", label: { en: "Networking & Security", fr: "Réseaux & Sécurité" } },
];

const img = (slug: string) => `/certificates/${slug}.png`;

export const certifications: Certification[] = [
  // AI & Data
  { slug: "datacamp-ai-engineer", name: "AI Engineer for Developers", issuer: "DataCamp", group: "ai-data", image: img("datacamp-ai-engineer") },
  { slug: "datacamp-data-analyst", name: "Data Analyst Associate", issuer: "DataCamp", group: "ai-data", image: img("datacamp-data-analyst") },
  { slug: "nvidia-deep-learning", name: "Deep Learning Fundamentals", issuer: "NVIDIA", group: "ai-data", image: img("nvidia-deep-learning") },
  { slug: "kodekloud-ai-fundamentals", name: "AI Fundamentals", issuer: "KodeKloud", group: "ai-data", image: img("kodekloud-ai-fundamentals") },
  { slug: "python-fundamentals", name: "Python Fundamentals", group: "ai-data", image: img("python-fundamentals") },
  // Cloud & DevOps
  { slug: "aws-cloud-foundations", name: "AWS Cloud Foundations", issuer: "AWS", group: "cloud-devops", image: img("aws-cloud-foundations") },
  { slug: "kodekloud-git", name: "Git & GitHub", issuer: "KodeKloud", group: "cloud-devops", image: img("kodekloud-git") },
  { slug: "kodekloud-linux", name: "Linux Fundamentals", issuer: "KodeKloud", group: "cloud-devops", image: img("kodekloud-linux") },
  // Dev & Databases
  { slug: "microsoft-csharp", name: "Foundational C#", issuer: "Microsoft / freeCodeCamp", group: "dev-db", image: img("microsoft-csharp") },
  { slug: "gate-angular-spring", name: "Angular & Spring Boot Developer", issuer: "Gate Training", group: "dev-db", image: img("gate-angular-spring") },
  { slug: "oracle-mysql-heatwave", name: "MySQL HeatWave Implementation Associate", issuer: "Oracle", group: "dev-db", image: img("oracle-mysql-heatwave") },
  { slug: "kodekloud-databases", name: "Database Fundamentals", issuer: "KodeKloud", group: "dev-db", image: img("kodekloud-databases") },
  // Networking & Security
  { slug: "cisco-ccna1", name: "CCNA 1", issuer: "Cisco", group: "network-security", image: img("cisco-ccna1") },
  { slug: "cisco-ccna2", name: "CCNA 2", issuer: "Cisco", group: "network-security", image: img("cisco-ccna2") },
  { slug: "cisco-cybersecurity", name: "Cybersecurity", issuer: "Cisco", group: "network-security", image: img("cisco-cybersecurity") },
];
