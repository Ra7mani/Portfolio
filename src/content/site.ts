import type { MaybeTodo } from "./types";

/**
 * Personal links. Values wrapped in { todo } are hidden on the site until replaced.
 */
export const links: {
  email: MaybeTodo<string>;
  linkedin: MaybeTodo<string>;
  github: string;
} = {
  email: "medrahmeni1@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohamed-rahmani-4947b3258/",
  github: "https://github.com/Ra7mani",
};

export const person = {
  firstName: "Mohamed",
  fullName: "Mohamed Rahmani",
};
