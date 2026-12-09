import type { MaybeTodo } from "./types";

/**
 * Personal links. Values wrapped in { todo } are hidden on the site until replaced.
 */
export const links: {
  email: MaybeTodo<string>;
  linkedin: MaybeTodo<string>;
  github: string;
} = {
  email: { todo: "Add your professional email address, e.g. \"name@example.com\"" },
  linkedin: { todo: "Add your LinkedIn profile URL" },
  github: "https://github.com/Ra7mani",
};

export const person = {
  firstName: "Mohamed",
  fullName: "Mohamed Rahmani",
};
