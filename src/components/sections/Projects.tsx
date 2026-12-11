import { useState, useRef, useEffect, useCallback } from "react";
import { projects, categories } from "@data/english/projects.en";
import { projects as projectsFr, categories as categoriesFr, pill_title as pillTitleFr, TITLE as titleFr, description as descriptionFr } from "@data/french/projects.fr";
import {
  Briefcase,
  Target,
  Globe,
  Palette,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProjectCard from "../ui/ProjectCard";
import ProjectModal from "../ui/ProjectModal";
import { categoryLabel } from "@utils/categories";
import FadeIn from "../animations/FadeIn";
import { useLanguage } from "@context/languageContextValue";
import { pill_title as pillTitleEn, TITLE as titleEn, description as descriptionEn } from "@data/english/projects.en";
import { FaWindowMaximize } from "react-icons/fa6";

const iconMap = {
  All: FaWindowMaximize,
  Web: Globe,
  Design: Palette,
  Business: Briefcase,
  Marketing: Target,
  Automation: Zap,
};

const GAP = 24; // px, matches `gap-6`

const Projects = () => {
  const { lang } = useLanguage();
  const content = lang === 'fr'
    ? { projects: projectsFr, categories: categoriesFr, pillTitle: pillTitleFr, title: titleFr, description: descriptionFr }
    : { projects, categories, pillTitle: pillTitleEn, title: titleEn, description: descriptionEn };
  const t = lang === 'fr'
    ? { prev: "Projets précédents", next: "Projets suivants", page: "Aller à la page" }
    : { prev: "Previous projects", next: "Next projects", page: "Go to page" };

  const [activeCategory, setActiveCategory] = useState("All");
  // Store the id (not the object) so the modal follows language changes
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const selectedProject = content.projects.find((p) => p.id === selectedId) ?? null;

  const filteredProjects =
    activeCategory === "All"
      ? content.projects
      : content.projects.filter((p) => p.category === activeCategory);

  // Recompute page info from the real scroll position, so it stays correct on resize / rotation
  const updatePager = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth + GAP;
    setPageCount(Math.max(1, Math.ceil((el.scrollWidth + GAP - 4) / step)));
    setPage(Math.round(el.scrollLeft / step));
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    updatePager();
    const ro = new ResizeObserver(updatePager);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeCategory, lang, updatePager]);

  const goToPage = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(index, 0), pageCount - 1);
    el.scrollTo({ left: clamped * (el.clientWidth + GAP), behavior: "smooth" });
  };

  return (
    <section id="projects" className="relative py-20 bg-black overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <FadeIn delay={100}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <FaWindowMaximize className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">{content.pillTitle}</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
              {content.title}
            </h2>

            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              {content.description}
            </p>
          </div>
        </FadeIn>

        {/* Categories */}
        <FadeIn delay={200}>
          <div className="flex flex-wrap justify-center gap-4 mb-12" role="group" aria-label="Filter projects">
            {content.categories.map((cat) => {
              const Icon = iconMap[cat as keyof typeof iconMap] || FaWindowMaximize;
              const active = activeCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all duration-300 ${active
                    ? "bg-primary/20 border-primary text-primary"
                    : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {categoryLabel(cat, lang)}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Carousel */}
        <FadeIn delay={200}>
          <div className="relative">

            {/* Scroll container: ALL projects are rendered, the arrows scroll by one page */}
            <div
              ref={trackRef}
              onScroll={updatePager}
              className="overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar"
            >
              <div className="flex gap-6 pb-4">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start"
                  >
                    <ProjectCard project={project} onOpen={(p) => setSelectedId(p.id)} />
                  </div>
                ))}
              </div>
            </div>

            {pageCount > 1 && (
              <>
                <button
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 0}
                  aria-label={t.prev}
                  className="absolute -left-8 lg:-left-15 md:-left-8 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur border border-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>

                <button
                  onClick={() => goToPage(page + 1)}
                  disabled={page >= pageCount - 1}
                  aria-label={t.next}
                  className="absolute -right-8 lg:-right-15 md:-right-8 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur border border-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>

                <div className="flex justify-center gap-2 mt-6">
                  {Array.from({ length: pageCount }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToPage(index)}
                      aria-label={`${t.page} ${index + 1}`}
                      aria-current={index === page}
                      className={`rounded-full transition-all duration-300 ${index === page
                        ? "bg-primary w-6 h-2"
                        : "bg-white/30 w-2 h-2 hover:bg-white/50"
                        }`}
                    />
                  ))}
                </div>
              </>
            )}

          </div>
        </FadeIn>

      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedId(null)}
        />
      )}
    </section>
  );
};

export default Projects;
