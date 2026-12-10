export type Lang = "en" | "fr";

/** A string available in every supported language. */
export type L10n = Record<Lang, string>;

/** Marks a value the owner still has to provide. Rendering code hides TODO values. */
export type Todo = { todo: string };

export type MaybeTodo<T> = T | Todo;

export function isTodo<T>(value: MaybeTodo<T> | undefined): value is Todo {
  return typeof value === "object" && value !== null && "todo" in value;
}

export type ProjectType = "professional" | "academic" | "personal" | "academic-personal";

/**
 * "used": appears in a project or internship of the profile.
 * "studied": listed as a skill / certification but not tied to a project.
 */
export type TechLevel = "used" | "studied";

export interface Tech {
  name: string;
  level?: TechLevel;
}

export interface ImageRef {
  src: string;
  alt: L10n;
  /** Width / height, e.g. "16/10". */
  ratio: string;
  /** Recommended export size shown on the placeholder. */
  dims: string;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  subtitle?: string;
  type: MaybeTodo<ProjectType>;
  context?: L10n;
  description: L10n;
  stack: string[];
  live?: MaybeTodo<string>;
  github?: MaybeTodo<string>;
  images: [ImageRef, ImageRef, ImageRef];
  asset?: string;
}

export interface Project {
  slug: string;
  name: string;
  type: MaybeTodo<ProjectType>;
  description: L10n;
  stack: string[];
  github?: MaybeTodo<string>;
  live?: MaybeTodo<string>;
  /** Optional cover shown at the top of the compact card. */
  image?: ImageRef;
}
