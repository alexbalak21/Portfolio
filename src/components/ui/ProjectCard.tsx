import { ExternalLink, Github, Maximize2, TrendingUp } from "lucide-react";
import { useLanguage } from "@context/languageContextValue";
import { categoryLabel } from "@utils/categories";
import type { Project } from "@types";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { lang } = useLanguage();
  const viewLabel = lang === "fr" ? "Voir le projet" : "View project";
  const {
    title,
    description,
    image,
    demoUrl,
    githubUrl,
    technologies = [],
    metrics,
  } = project;

  return (
    <div className="relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 group">

      {/* Image */}
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Hover hint */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black/60 backdrop-blur-md border border-white/20 rounded-full">
            <Maximize2 className="w-4 h-4" />
            {viewLabel}
          </span>
        </div>

        {/* Action buttons (above the clickable overlay) */}
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-3">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View Demo"
              className="p-3 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 hover:bg-primary/30 hover:border-primary/50 transition-all duration-300 hover:scale-110"
            >
              <ExternalLink className="w-4 h-4 text-white" />
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View Code"
              className="p-3 bg-black/10 backdrop-blur-md rounded-lg border border-white/20 hover:bg-primary/30 hover:border-primary/50 transition-all duration-300 hover:scale-110"
            >
              <Github className="w-4 h-4 text-white" />
            </a>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs font-medium text-white bg-black/40 backdrop-blur-sm border border-white/20 rounded-full">
            {categoryLabel(project.category, lang)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold md:text-start text-center text-white mb-2 group-hover:text-primary/90 transition-colors duration-300 ">
            {/* Stretched button: the ::after covers the whole card, so image and body are clickable */}
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-haspopup="dialog"
              className="cursor-pointer text-inherit font-inherit text-left after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:rounded-2xl"
            >
              {title}
            </button>
          </h3>
          <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-2xl hover:bg-primary/20 transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Metrics */}
        {metrics && (
          <div className="flex items-center gap-2 pt-3 border-t border-white/10 ">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <p className="text-sm font-medium text-green-400">{metrics}</p>
          </div>
        )}
      </div>
    </div>
  );
}
