import type { L10n } from "./types";

export type CertGroup = "ai-data" | "cloud-devops" | "dev-db" | "network-security" | "events";

export interface Certification {
  slug: string;
  /** Title as written on the certificate. */
  name: string;
  /** Issuer shown on the certificate. Undefined when unknown. */
  issuer?: string;
  group: CertGroup;
  /** Image path under /public. A missing file shows a placeholder. */
  image: string;
}

export const certificationsHeading: L10n = { en: "Certifications", fr: "Certifications" };

export const certGroups: { id: CertGroup; label: L10n }[] = [
  { id: "ai-data", label: { en: "AI & Data", fr: "IA & Données" } },
  { id: "cloud-devops", label: { en: "Cloud & DevOps", fr: "Cloud & DevOps" } },
  { id: "dev-db", label: { en: "Dev & Databases", fr: "Dev & Bases de données" } },
  { id: "network-security", label: { en: "Networking & Security", fr: "Réseaux & Sécurité" } },
  { id: "events", label: { en: "Events", fr: "Événements" } },
];

const img = (slug: string) => `/certificates/${slug}.webp`;

export const certifications: Certification[] = [
  // AI & Data
  { slug: "datacamp-ai-engineer", name: "AI Engineer for Developers Associate", issuer: "DataCamp", group: "ai-data", image: img("datacamp-ai-engineer") },
  { slug: "datacamp-data-analyst", name: "Data Analyst Associate", issuer: "DataCamp", group: "ai-data", image: img("datacamp-data-analyst") },
  { slug: "nvidia-deep-learning", name: "Fundamentals of Deep Learning", issuer: "NVIDIA", group: "ai-data", image: img("nvidia-deep-learning") },
  { slug: "kodekloud-ai-fundamentals", name: "AI-900: Azure AI Fundamentals (course)", issuer: "KodeKloud", group: "ai-data", image: img("kodekloud-ai-fundamentals") },
  { slug: "kodekloud-ai-engineer", name: "AI-102: Azure AI Engineer Associate (course)", issuer: "KodeKloud", group: "ai-data", image: img("kodekloud-ai-engineer") },
  { slug: "kodekloud-genai-llms", name: "NVIDIA Generative AI LLMs Associate (course)", issuer: "KodeKloud", group: "ai-data", image: img("kodekloud-genai-llms") },
  { slug: "kodekloud-ai-agents", name: "AI Agents Fundamentals", issuer: "KodeKloud", group: "ai-data", image: img("kodekloud-ai-agents") },
  { slug: "python-fundamentals", name: "PCAP: Python Certification Course", issuer: "KodeKloud", group: "ai-data", image: img("python-fundamentals") },
  // Cloud & DevOps
  { slug: "aws-cloud-foundations", name: "AWS Academy Cloud Foundations", issuer: "AWS Academy", group: "cloud-devops", image: img("aws-cloud-foundations") },
  { slug: "kodekloud-cloud-computing", name: "Cloud Computing Fundamentals", issuer: "KodeKloud", group: "cloud-devops", image: img("kodekloud-cloud-computing") },
  { slug: "kodekloud-git", name: "GitHub Actions (course)", issuer: "KodeKloud", group: "cloud-devops", image: img("kodekloud-git") },
  { slug: "kodekloud-linux", name: "Crash Course: Linux for Absolute Beginners", issuer: "KodeKloud", group: "cloud-devops", image: img("kodekloud-linux") },
  // Dev & Databases
  { slug: "microsoft-csharp", name: "Foundational C# with Microsoft", issuer: "Microsoft / freeCodeCamp", group: "dev-db", image: img("microsoft-csharp") },
  { slug: "gate-angular-spring", name: "Angular & Spring Boot Developer", issuer: "Gate Training", group: "dev-db", image: img("gate-angular-spring") },
  { slug: "oracle-mysql-heatwave", name: "MySQL HeatWave Implementation Certified Associate", issuer: "Oracle", group: "dev-db", image: img("oracle-mysql-heatwave") },
  { slug: "kodekloud-databases", name: "Database Fundamentals", issuer: "KodeKloud", group: "dev-db", image: img("kodekloud-databases") },
  { slug: "kodekloud-programming", name: "Programming Fundamentals", issuer: "KodeKloud", group: "dev-db", image: img("kodekloud-programming") },
  // Networking & Security
  { slug: "cisco-ccna1", name: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", group: "network-security", image: img("cisco-ccna1") },
  { slug: "cisco-ccna2", name: "CCNA: Switching, Routing and Wireless Essentials", issuer: "Cisco Networking Academy", group: "network-security", image: img("cisco-ccna2") },
  { slug: "cisco-cybersecurity", name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", group: "network-security", image: img("cisco-cybersecurity") },
  // Events (participation, not a certification)
  { slug: "liltech-2026", name: "LilTech 2026: Certificate of Appreciation", issuer: "GDG On Campus EPI", group: "events", image: img("liltech-2026") },
];
