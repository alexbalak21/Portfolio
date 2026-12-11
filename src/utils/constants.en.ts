import type { PersonalInfo, SocialLinks, NavLink } from "@types";

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Alexandre Balakirev',
  shortName: 'Alex B.',
  title: 'Full Stack Java, JavaScript, Python Developer',
  email: 'alex.balak@outlook.com',
  location: 'San Francisco, CA',
  tagline: 'Crafting seamless digital experiences with modern web technology',
  resume: '/cv-en.pdf',
  bio: [
    `I'm a passionate React developer with over 3 years of experience building scalable, performant web applications. I specialize in creating intuitive user interfaces that combine beautiful design with exceptional functionality.`,
    `My expertise spans the entire frontend ecosystem, from React and Next.js to TypeScript and modern CSS frameworks. I'm committed to writing clean, maintainable code and staying current with the latest web technologies.`,
    `When I'm not coding, you'll find me contributing to open-source projects, writing technical articles, or exploring new design trends.`
  ]
};

export const SOCIAL_LINKS: SocialLinks = {
  github: 'https://github.com/alexbalak21',
  linkedin: 'https://www.linkedin.com/in/alexandre-balakirev/'
};

export const NAV_LINKS: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' }
];

export const HIRE_ME_LINK = 'Hire Me';
