/**
 * Marquee tiles. Only technologies that appear in the profile.
 * `icon` names a Lucide icon used as a simple visual mark.
 */
export type TechIcon =
  | "code"
  | "table"
  | "brain"
  | "layers"
  | "triangle"
  | "leaf"
  | "cat"
  | "rocket"
  | "smartphone"
  | "database"
  | "container"
  | "workflow"
  | "git"
  | "shield"
  | "radio"
  | "map"
  | "test"
  | "terminal"
  | "server"
  | "chart"
  | "key"
  | "credit"
  | "scan"
  | "wind";

export interface MarqueeTech {
  name: string;
  icon: TechIcon;
}

export const marqueeRowA: MarqueeTech[] = [
  { name: "Python", icon: "code" },
  { name: "Pandas", icon: "table" },
  { name: "NumPy", icon: "table" },
  { name: "Scikit-learn", icon: "brain" },
  { name: "Matplotlib", icon: "chart" },
  { name: "Seaborn", icon: "chart" },
  { name: "Plotly", icon: "chart" },
  { name: "Flask", icon: "triangle" },
  { name: ".NET Core", icon: "layers" },
  { name: "C#", icon: "code" },
  { name: "Angular", icon: "triangle" },
  { name: "Spring Boot", icon: "leaf" },
  { name: "NestJS", icon: "cat" },
  { name: "Next.js", icon: "rocket" },
];

export const marqueeRowB: MarqueeTech[] = [
  { name: "TypeScript", icon: "code" },
  { name: "Flutter", icon: "smartphone" },
  { name: "PostgreSQL", icon: "database" },
  { name: "MySQL", icon: "database" },
  { name: "SQL Server", icon: "database" },
  { name: "Supabase", icon: "database" },
  { name: "Docker", icon: "container" },
  { name: "GitHub Actions", icon: "workflow" },
  { name: "Git", icon: "git" },
  { name: "Keycloak", icon: "key" },
  { name: "SignalR", icon: "radio" },
  { name: "Leaflet", icon: "map" },
  { name: "Cypress", icon: "test" },
  { name: "Tailwind CSS", icon: "wind" },
];
