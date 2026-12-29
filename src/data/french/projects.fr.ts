import type { Project } from "@types";

export const pill_title = "Mes Projets";
export const TITLE = "Travaux Sélectionnés";
export const description = "Découvrez une sélection de mes projets les plus impactants, mettant en valeur mon expertise en Java, Python, TypeScript et le développement web moderne. Chaque projet illustre mon engagement envers une architecture propre, l'évolutivité et un design centré utilisateur.";
export const categories: string[] = ['All', 'Web Apps', 'UI Components', 'Full Stack', 'Frontend'];

export const projects: Project[] = [
  {
    id: 10,
    title: "Orbit — Gestion d'équipes et de projets",
    description: "Une application full-stack de gestion d'équipes et de projets. Les équipes organisent leurs projets, déplacent les tâches sur un tableau, prennent du travail dans une réserve commune et suivent les échéances dans un calendrier, avec des accès selon le rôle : administrateur, manager ou membre.",
    image: "/images/projects/Orbit/Dashboard.jpg",
    category: "Full Stack",
    technologies: [
      "Flask",
      "PostgreSQL",
      "Vue 3",
      "TypeScript",
      "Tailwind CSS"
    ],
    metrics: "Planifiez, attribuez et suivez le travail de votre équipe",
    demoUrl: "https://alex-dev.alwaysdata.net/orbit/",
    githubUrl: "https://github.com/alexbalak21/Orbit-Workspace",
    note: "Les données de démonstration sont partagées entre les visiteurs et peuvent être réinitialisées à tout moment.",
    gallery: [
      "/images/projects/Orbit/Dashboard.jpg",
      "/images/projects/Orbit/Projects.jpg",
      "/images/projects/Orbit/Calendar.jpg"
    ],
    readme: [
      {
        "title": "À propos",
        "text": "Un espace de travail pour gérer projets et tâches en équipe, composé d'une API Flask à l'architecture en couches et d'un front Vue 3, servis comme une seule application."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "Rôles administrateur, manager et membre, avec accès par projet",
          "Vues tableau et liste, priorités, échéances et commentaires",
          "Réserve de tâches où les membres choisissent leur travail",
          "Calendrier, fil d'activité et notifications dans l'application",
          "Mode sombre et connexion démo en un clic"
        ]
      },
      {
        "title": "Démo",
        "text": "Aucun compte nécessaire : choisissez un utilisateur de démonstration pour explorer l'application en tant qu'administrateur, manager ou membre."
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Application full-stack de gestion d'équipe"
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
        "label": "Base de données",
        "value": "PostgreSQL"
      },
      {
        "label": "Hébergement",
        "value": "alwaysdata"
      }
    ]
  },

  {
    id: 1,
    title: "Portail de Support / Gestionnaire de Tickets",
    description: "Un portail de support full-stack moderne. Les utilisateurs soumettent des tickets via une interface claire et intuitive, les agents répondent via un système de conversation intégré, et les managers disposent de tableaux de bord complets avec statistiques.",
    image: "/images/projects/support-portal.webp",
    category: "Full Stack",
    technologies: ["Spring Boot", "PostgreSQL", "React", "Tailwind"],
    metrics: "Application complète déployée sur Render",
    demoUrl: "https://suppurt-portal.onrender.com",
    githubUrl: "https://github.com/alexbalak21/Suppurt-Portal",
    note: "Hébergé sur l'offre gratuite de Render : le premier chargement peut prendre jusqu'à une minute, le temps que le serveur démarre.",
    gallery: ["/images/projects/support-portal.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "À propos",
        "text": "Un portail de support full-stack qui couvre tout le cycle de vie d'un ticket : les utilisateurs signalent un problème, les agents le traitent et les managers suivent la performance de l'équipe."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "Soumission de tickets claire et intuitive",
          "Conversation intégrée entre utilisateurs et agents",
          "Tableaux de bord manager avec graphiques et statistiques",
          "Application complète déployée en production sur Render"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Application web full-stack"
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
        "label": "Base de données",
        "value": "PostgreSQL"
      },
      {
        "label": "Hébergement",
        "value": "Render"
      }
    ]
  },

  {
    id: 2,
    title: "DocEditor — Gestion de documents",
    description: "Un éditeur de documents full-stack pour créer et gérer des factures, devis, proformas, avoirs et bons de livraison. Il inclut des catalogues de clients et d'articles, un aperçu A4 en direct et l'import/export JSON.",
    image: "/images/projects/DocEdit/03-editor-invoice.png",
    category: "Full Stack",
    technologies: ["Flask", "Python", "Vue 3", "Tailwind CSS", "MySQL"],
    metrics: "Créez, prévisualisez, exportez et imprimez vos documents",
    demoUrl: "https://alex-dev.alwaysdata.net/doc-editor",
    githubUrl : "https://github.com/alexbalak21/DocEditor",
    note: "La démo en ligne utilise des données fictives réinitialisées toutes les heures.",
    gallery: [
      "/images/projects/DocEdit/01-documents.png",
      "/images/projects/DocEdit/03-editor-invoice.png",
      "/images/projects/DocEdit/04-customers.png"
    ],
    readme: [
      {
        "title": "À propos",
        "text": "Une application full-stack de gestion de documents pour créer et organiser des documents commerciaux, avec un éditeur et un aperçu A4 imprimable."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "Créer des factures, devis, proformas, avoirs et bons de livraison",
          "Gérer les catalogues de clients et d'articles",
          "Prévisualiser les documents en direct, les imprimer ou les exporter en PDF",
          "Importer et exporter les données au format JSON"
        ]
      },
      {
        "title": "Démo",
        "text": "La démo publique est accessible sans connexion et utilise des données fictives réinitialisées toutes les heures."
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Application full-stack de gestion de documents"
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
        "label": "Base de données",
        "value": "MySQL"
      }
    ]
  },

  {
    id: 4,
    title: "Application Web de Notes",
    description: "Une application de notes web construite avec React, Vite, Material-UI et Flask. Organisez vos notes avec des catégories et des couleurs personnalisées dans une interface propre et intuitive.",
    image: "/images/projects/notes-app.webp",
    category: "Web Apps",
    technologies: ["Python", "Flask", "React", "Material-UI"],
    metrics: "Application simple avec Material-UI",
    demoUrl: "https://alex.alwaysdata.net/notes-app",
    githubUrl: "https://github.com/alexbalak21/Notes-App",
    gallery: ["/images/projects/notes-app.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "À propos",
        "text": "Une application web de notes pour organiser vos idées dans une interface propre et intuitive, avec des catégories et des couleurs de votre choix."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "Créer, modifier et supprimer des notes",
          "Catégories et couleurs personnalisées",
          "Interface basée sur Material-UI",
          "Front React connecté à une API Flask"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Application web"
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
        "label": "Hébergement",
        "value": "alwaysdata"
      }
    ]
  },
  {
    id: 5,
    title: "Plateforme E-Commerce",
    description: "Un site e-commerce moderne construit avec HTML, CSS et JavaScript.",
    image: "/images/projects/shop.webp",
    category: "Frontend",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    metrics: "Template pour application e-commerce full-stack",
    demoUrl: "https://alexbalak21.github.io/E-commece-Shop/",
    githubUrl: "https://github.com/alexbalak21/E-commece-Shop",
    gallery: ["/images/projects/shop.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "À propos",
        "text": "Une boutique e-commerce moderne construite en HTML, CSS et JavaScript pur. Elle sert de template pour une application e-commerce full-stack."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "Page de liste de produits",
          "Mise en page responsive grâce à Bootstrap",
          "Léger : aucun framework nécessaire"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Template front-end"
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
        "label": "Hébergement",
        "value": "GitHub Pages"
      }
    ]
  },
  {
    id: 6,
    title: "Application Liste de Tâches",
    description: "Une application ToDo simple, propre et efficace construite en JavaScript vanilla.",
    image: "/images/projects/todo.webp",
    category: "Frontend",
    technologies: ["HTML5", "CSS3", "JavaScript", "SQLite"],
    metrics: "Application web pour gérer les tâches quotidiennes",
    demoUrl: "https://alexbalak21.github.io/Todo-List/",
    githubUrl: "https://github.com/alexbalak21/Todo-List",
    gallery: ["/images/projects/todo.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "À propos",
        "text": "Une application de liste de tâches simple, propre et efficace, construite en JavaScript vanilla pour gérer ses tâches quotidiennes."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "Ajout et gestion rapides des tâches",
          "Interface minimaliste",
          "Sans framework : HTML, CSS et JavaScript"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Application web"
      },
      {
        "label": "Stack",
        "value": "HTML5, CSS3, JavaScript"
      },
      {
        "label": "Stockage",
        "value": "SQLite"
      },
      {
        "label": "Hébergement",
        "value": "GitHub Pages"
      }
    ]
  },
  {
    id: 7,
    title: "Site Web Novocib",
    description: "Un site web moderne et responsive pour Novocib, une entreprise proposant des solutions innovantes.",
    image: "/images/projects/novocib.webp",
    category: "Full Stack",
    technologies: ["Laravel", "MySQL", "Bootstrap"],
    metrics: "Augmentation de la visibilité et des ventes de 70%",
    demoUrl: "https://www.novocib.com/",
    gallery: ["/images/projects/novocib.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "À propos",
        "text": "Un site web d'entreprise moderne et responsive pour Novocib, une entreprise proposant des solutions innovantes."
      },
      {
        "title": "Résultats",
        "items": [
          "Augmentation de la visibilité et des ventes de 70%",
          "Design responsive pour ordinateur et mobile"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Site d'entreprise"
      },
      {
        "label": "Backend",
        "value": "Laravel (PHP)"
      },
      {
        "label": "Base de données",
        "value": "MySQL"
      },
      {
        "label": "Frontend",
        "value": "Bootstrap"
      }
    ]
  },
  {
    id: 8,
    title: "Générateur de Mots de Passe",
    description: "Un générateur de mots de passe simple construit en JavaScript vanilla, Bootstrap et HTML.",
    image: "/images/projects/password-generator.webp",
    category: "Web Apps",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    metrics: "Utilitaire pour usage quotidien",
    demoUrl: "https://alex.alwaysdata.net/apps/passgen",
    githubUrl: "https://github.com/alexbalak21/Password-Generator",
    gallery: ["/images/projects/password-generator.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "À propos",
        "text": "Un générateur de mots de passe simple construit en JavaScript vanilla, Bootstrap et HTML. Un petit utilitaire pour un usage quotidien."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "Génère des mots de passe robustes en un clic",
          "Interface Bootstrap épurée",
          "Fonctionne entièrement dans le navigateur"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Utilitaire web"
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
        "label": "Hébergement",
        "value": "alwaysdata"
      }
    ]
  },
  {
    id: 9,
    title: "Bibliothèque de Composants Tailwind CSS",
    description: "Une application React moderne construite avec Tailwind CSS v4, avec un système de thèmes dynamique (22 couleurs, mode sombre/clair) et une bibliothèque complète de composants UI.",
    image: "/images/projects/tailwind-components.webp",
    category: "UI Components",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Vite"],
    metrics: "Bibliothèque de composants Tailwind CSS",
    demoUrl: "https://alexbalak21.github.io/Tailwind-Component-Library/",
    githubUrl: "https://github.com/alexbalak21/Tailwind-Component-Library",
    gallery: ["/images/projects/tailwind-components.webp"], // add up to 3 screenshots here
    readme: [
      {
        "title": "À propos",
        "text": "Une application React moderne construite avec Tailwind CSS v4, avec un système de thèmes dynamique et une bibliothèque complète de composants UI."
      },
      {
        "title": "Fonctionnalités clés",
        "items": [
          "22 thèmes de couleurs au choix",
          "Mode sombre et mode clair",
          "Composants UI réutilisables et prêts à l'emploi"
        ]
      }
    ],
    specs: [
      {
        "label": "Type",
        "value": "Bibliothèque de composants UI"
      },
      {
        "label": "Frontend",
        "value": "React, TypeScript, Vite"
      },
      {
        "label": "Style",
        "value": "Tailwind CSS v4"
      },
      {
        "label": "Hébergement",
        "value": "GitHub Pages"
      }
    ],
  },

];