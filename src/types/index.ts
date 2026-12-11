export type SkillLevel = "Expert" | "Advanced" | "Intermediate";

export interface PersonalInfo {
  name: string;
  shortName?: string;
  title: string;
  email: string;
  location: string;
  tagline: string;
  resume: string;
  bio: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram?: string;
  twitter?: string;
  dribbble?: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface NavLink {
  id: string;
  label: string;
}

export interface HeroInfo {
  short_title: string;
  title: string;
  location: string;
  name: string;
  description: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  metrics?: string;
  demoUrl?: string;
  githubUrl?: string;
  /** Optional heads-up shown in the modal (e.g. cold-start warning). */
  note?: string;
  /** Up to 3 screenshots shown in the project modal (falls back to `image`). */
  gallery?: string[];
  /** README-style explanation shown in the project modal. */
  readme?: ReadmeSection[];
  /** Technical specifications shown in the project modal. */
  specs?: ProjectSpec[];
}

export interface ReadmeSection {
  title: string;
  text?: string;
  items?: string[];
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Skill {
  id: number;
  name: string;
  icon: string;
  level: SkillLevel;
  experience: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  rating: number;
}