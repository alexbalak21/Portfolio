import type { Project } from "@types";

export const pill_title = "My Projects";
export const TITLE = "Featured Work";
export const description = "Explore a selection of my most impactful projects, showcasing my expertise in Java, Python, TypeScript, and modern web development. Each project highlights my commitment to clean architecture, scalability, and user-centric design.";


export const projects: Project[] = [
  {
    id: 10,
    title: "Orbit — Team & Project Management",
    description: "A full-stack team and project management app. Teams organise projects, move tasks across a board, claim work from a shared pool and follow deadlines on a calendar, with role-based access for admins, managers and members.",
    image: "/images/projects/Orbit/Dashboard.jpg",
    category: "Full Stack",
    technologies: [
      "Flask",
      "PostgreSQL",
      "Vue 3",
      "TypeScript",
      "Tailwind CSS"
    ],
    metrics: "Plan, assign and track your team's work",
    demoUrl: "https://alex-dev.alwaysdata.net/orbit/",
    githubUrl: "https://github.com/alexbalak21/Orbit-Workspace",
    note: "The demo data is shared between visitors and may be reset at any time.",
    gallery: [
      "/images/projects/Orbit/Dashboard.jpg",
      "/images/projects/Orbit/Projects.jpg",
      "/images/projects/Orbit/Calendar.jpg"
    ],
    readme: [
      {
        "title": "About",
        "text": "A workspace app where teams manage projects and tasks, built as a Flask API with a layered architecture and a Vue 3 front end, served as a single application."
      },
      {
        "title": "Key features",
        "items": [
          "Admin, Manager and Member roles with per-project access",
          "Task board and list views, priorities, due dates and comments",
          "Shared task pool where members claim work",
          "Calendar, activity feed and in-app notifications",
          "Dark mode and one-click demo sign-in"
        ]
      },
      {
        "title": "Demo",
        "text": "No account needed: pick a demo user to explore the app as an admin, manager or member."
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Full-stack team management application"
      },
      {
        "label": "Frontend",
        "value": "Vue 3, TypeScript, Pinia, Tailwind CSS"
      },
      {
        "label": "Backend",
        "value": "Python, Flask, SQLAlchemy"
      },
      {
        "label": "Database",
        "value": "PostgreSQL"
      },
      {
        "label": "Hosting",
        "value": "alwaysdata"
      }
    ]
  },

   {
    id: 1,
    title: "Issue Tracker / Support Portal App",
    description: "A full-stack modern Support Portal. Users can submit issues through a clean and intuitive interface, support agents can respond via an integrated ticket‑based conversation system, and managers maintain full oversight with dedicated dashboards, graphs, and performance statistics.",
    image: "/images/projects/support-portal.webp",
    category: "Full Stack",
    technologies: ["Spring Boot", "PostgreSQL", "React", "Tailwind"],
    metrics: "Full Deployed Application on Render",
    demoUrl: "https://suppurt-portal.onrender.com",
    githubUrl: "https://github.com/alexbalak21/Suppurt-Portal",
    note: "Hosted on Render's free tier: the first load can take up to a minute while the server wakes up.",
    gallery: ["/images/projects/support-portal.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "About",
        "text": "A full-stack support portal that covers the whole life of a support ticket: users report an issue, agents handle it, and managers keep an eye on how the team is performing."
      },
      {
        "title": "Key features",
        "items": [
          "Clean and intuitive ticket submission for users",
          "Ticket-based conversation between users and support agents",
          "Manager dashboards with graphs and performance statistics",
          "Fully deployed and running in production on Render"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Full-stack web application"
      },
      {
        "label": "Frontend",
        "value": "React, Tailwind CSS"
      },
      {
        "label": "Backend",
        "value": "Spring Boot (Java)"
      },
      {
        "label": "Database",
        "value": "PostgreSQL"
      },
      {
        "label": "Hosting",
        "value": "Render"
      }
    ]
  },
    {
    id: 2,
    title: "DocEditor — Document Management App",
    description: "A full-stack document editor for creating and managing invoices, quotes, proformas, credit notes, and delivery notes. Includes customer and item catalogs, a live A4 preview, and JSON import/export.",
    image: "/images/projects/DocEdit/03-editor-invoice.png",
    category: "Full Stack",
    technologies: ["Flask", "Python", "Vue 3", "Tailwind CSS", "MySQL"],
    metrics: "Create, preview, export, and print business documents",
    demoUrl: "https://alex-dev.alwaysdata.net/doc-editor",
    githubUrl : "https://github.com/alexbalak21/DocEditor",
    note: "The live demo uses fictional data that resets every hour.",
    gallery: [
      "/images/projects/DocEdit/01-documents.png",
      "/images/projects/DocEdit/03-editor-invoice.png",
      "/images/projects/DocEdit/04-customers.png"
    ],
    readme: [
      {
        "title": "About",
        "text": "A full-stack document management app for creating and organizing business documents, with a live editor and printable A4 preview."
      },
      {
        "title": "Key features",
        "items": [
          "Create invoices, quotes, proformas, credit notes, and delivery notes",
          "Manage customer and item catalogs",
          "Preview documents live and print or export them as PDF",
          "Import and export data as JSON"
        ]
      },
      {
        "title": "Demo",
        "text": "The public demo runs without login and uses fictional data that resets every hour."
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Full-stack document management application"
      },
      {
        "label": "Frontend",
        "value": "Vue 3, Tailwind CSS"
      },
      {
        "label": "Backend",
        "value": "Python, Flask"
      },
      {
        "label": "Database",
        "value": "MySQL"
      }
    ]
  },
  {
    id: 3,
    title: "Notes Web App",
    description: "A notes web application built with React, Vite, Material-UI, and Flask. Organize your notes with custom categories and colors in a clean, intuitive interface.",
    image: "/images/projects/notes-app.webp",
    category: "Web Apps",
    technologies: ["Python", "Flask", "React", "Material-UI"],
    metrics: "A simple app using Material-UI",
    demoUrl: "https://alex.alwaysdata.net/notes-app",
    githubUrl: "https://github.com/alexbalak21/Notes-App",
    gallery: ["/images/projects/notes-app.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "About",
        "text": "A notes web application to organise your thoughts in a clean, intuitive interface, with categories and colours you choose yourself."
      },
      {
        "title": "Key features",
        "items": [
          "Create, edit and delete notes",
          "Custom categories and colours",
          "Material-UI based interface",
          "React front end talking to a Flask API"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Web application"
      },
      {
        "label": "Frontend",
        "value": "React, Vite, Material-UI"
      },
      {
        "label": "Backend",
        "value": "Python, Flask"
      },
      {
        "label": "Hosting",
        "value": "alwaysdata"
      }
    ]
  },
   {
    id: 4,
    title: "E-Commerce Platform",
    description: "A modern e-commerce website built with HTML, CSS, and JavaScript.",
    image: "/images/projects/shop.webp",
    category: "Frontend",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    metrics: "Template for fullstack e-commerce application",
    demoUrl: "https://alexbalak21.github.io/E-commece-Shop/",
    githubUrl: "https://github.com/alexbalak21/E-commece-Shop",
    gallery: ["/images/projects/shop.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "About",
        "text": "A modern e-commerce storefront built with plain HTML, CSS and JavaScript. It is meant to be used as a template for a full-stack e-commerce application."
      },
      {
        "title": "Key features",
        "items": [
          "Product listing page",
          "Responsive layout powered by Bootstrap",
          "Lightweight: no framework required"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Front-end template"
      },
      {
        "label": "Stack",
        "value": "HTML5, CSS3, JavaScript"
      },
      {
        "label": "UI",
        "value": "Bootstrap"
      },
      {
        "label": "Hosting",
        "value": "GitHub Pages"
      }
    ]
  },
  {
    id: 5,
    title: "To-Do List App",
    description: "A simple, clean, and efficient ToDo List application built with vanilla JavaScript.",
    image: "/images/projects/todo.webp",
    category: "Frontend",
    technologies: ["HTML5", "CSS3", "JavaScript", "SQLite"],
    metrics: "Web application used to manage daily tasks",
    demoUrl: "https://alexbalak21.github.io/Todo-List/",
    githubUrl: "https://github.com/alexbalak21/Todo-List",
    gallery: ["/images/projects/todo.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "About",
        "text": "A simple, clean and efficient to-do list application built with vanilla JavaScript, used to manage daily tasks."
      },
      {
        "title": "Key features",
        "items": [
          "Add and manage tasks quickly",
          "Minimal, distraction-free interface",
          "No framework: just HTML, CSS and JavaScript"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Web application"
      },
      {
        "label": "Stack",
        "value": "HTML5, CSS3, JavaScript"
      },
      {
        "label": "Storage",
        "value": "SQLite"
      },
      {
        "label": "Hosting",
        "value": "GitHub Pages"
      }
    ]
  },
  {
    id: 6,
    title: "Novocib Company Website",
    description: "A modern, responsive website for Novocib, a company providing innovative solutions.",
    image: "/images/projects/novocib.webp",
    category: "Full Stack",
    technologies: ["Laravel", "MySQL", "Bootstrap"],
    metrics: "Increased visibility and sales by 70%",
    demoUrl: "https://www.novocib.com/",
    gallery: ["/images/projects/novocib.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "About",
        "text": "A modern, responsive company website for Novocib, a company providing innovative solutions."
      },
      {
        "title": "Results",
        "items": [
          "Increased visibility and sales by 70%",
          "Responsive design for desktop and mobile"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Company website"
      },
      {
        "label": "Backend",
        "value": "Laravel (PHP)"
      },
      {
        "label": "Database",
        "value": "MySQL"
      },
      {
        "label": "Frontend",
        "value": "Bootstrap"
      }
    ]
  },
  {
    id: 7,
    title: "Password Generator",
    description: "A simple password generator built with vanilla JavaScript, Bootstrap and HTML.",
    image: "/images/projects/password-generator.webp",
    category: "Web Apps",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    metrics: "Utility application for everyday use",
    demoUrl: "https://alex.alwaysdata.net/apps/passgen",
    githubUrl: "https://github.com/alexbalak21/Password-Generator",
    gallery: ["/images/projects/password-generator.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "About",
        "text": "A simple password generator built with vanilla JavaScript, Bootstrap and HTML. A small utility for everyday use."
      },
      {
        "title": "Key features",
        "items": [
          "Generates strong passwords in one click",
          "Clean Bootstrap interface",
          "Runs entirely in the browser"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Utility web app"
      },
      {
        "label": "Stack",
        "value": "HTML5, CSS3, JavaScript"
      },
      {
        "label": "UI",
        "value": "Bootstrap"
      },
      {
        "label": "Hosting",
        "value": "alwaysdata"
      }
    ]
  },
  {
    id: 8,
    title: "Tailwind CSS Component Library",
    description: "A modern React application built with Tailwind CSS v4, featuring a dynamic theme system with 22 color options and dark/light mode support, plus a complete UI component library.",
    image: "/images/projects/tailwind-components.webp",
    category: "UI Components",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Vite"],
    metrics: "Tailwind CSS component library",
    demoUrl: "https://alexbalak21.github.io/Tailwind-Component-Library/",
    githubUrl: "https://github.com/alexbalak21/Tailwind-Component-Library",
    gallery: ["/images/projects/tailwind-components.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "About",
        "text": "A modern React application built with Tailwind CSS v4, featuring a dynamic theme system and a complete UI component library."
      },
      {
        "title": "Key features",
        "items": [
          "22 selectable colour themes",
          "Dark and light mode support",
          "Reusable, ready-to-use UI components"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "UI component library"
      },
      {
        "label": "Frontend",
        "value": "React, TypeScript, Vite"
      },
      {
        "label": "Styling",
        "value": "Tailwind CSS v4"
      },
      {
        "label": "Hosting",
        "value": "GitHub Pages"
      }
    ]
  },
];


export const categories: string[] = ['All', 'Web Apps', 'UI Components', 'Full Stack', 'Frontend'];