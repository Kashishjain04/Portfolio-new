import { featured, site } from "./content";

export const me = {
  name: site.name,
  role: site.role,
  location: site.location,
  experience_years: 3,
  focus: ["APIs", "data models", "background jobs"],
  stack: ["Ruby on Rails", "Node.js", "TypeScript", "PostgreSQL", "Redis"],
  projects: featured.map((p) => p.name),
  outside_work: ["EV road trips", "gym"],
  contact: site.email,
};
