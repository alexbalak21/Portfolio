import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Github, Info, TrendingUp, X } from "lucide-react";
import type { Project } from "@types";
import { useLanguage } from "@context/languageContextValue";
import { categoryLabel } from "@utils/categories";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const labels = {
  en: {
    close: "Close",
    demo: "Live demo",
    code: "Source code",
    readme: "README",
    specs: "Specifications",
    tech: "Technologies",
    enlarge: "Enlarge image",
  },
  fr: {
    close: "Fermer",
    demo: "Voir la démo",
    code: "Code source",
    readme: "README",
    specs: "Spécifications",
    tech: "Technologies",
    enlarge: "Agrandir l'image",
  },
};

const gridCols: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage();
  const t = labels[lang];
  const [lightbox, setLightbox] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const {
    title,
    category,
    description,
    image,
    gallery,
    readme = [],
    specs = [],
    technologies = [],
    metrics,
    note,
    demoUrl,
    githubUrl,
  } = project;

  const pictures = (gallery && gallery.length > 0 ? gallery : [image]).slice(0, 3);

  // Lock page scroll, move focus into the modal, restore focus on close
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  // Escape closes the lightbox first, then the modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (lightbox) setLightbox(null);
      else onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-1100 flex items-end sm:items-center justify-center sm:p-6 bg-black/80 backdrop-blur-sm animate-[modalFade_0.2s_ease-out]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto hide-scrollbar bg-[#0a0a0a] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl shadow-primary/5 animate-[modalIn_0.3s_ease-out]"
      >
        {/* Header: title centred at the top */}
        <div className="sticky top-0 z-10 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 px-6 py-5 text-center">
          <span className="inline-block mb-2 px-3 py-1 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-full">
            {categoryLabel(category, lang)}
          </span>
          <h3
            id="project-modal-title"
            className="text-2xl sm:text-3xl font-normal text-white px-10"
          >
            {title}
          </h3>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label={t.close}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:border-primary/40 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-10">
          {/* Pictures */}
          <div className={`grid grid-cols-1 ${gridCols[pictures.length]} gap-4`}>
            {pictures.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setLightbox(src)}
                aria-label={`${t.enlarge} ${i + 1}`}
                className="group relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-white/5 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <img
                  src={src}
                  alt={`${title} – ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>

          {/* Short description + metric */}
          <div className="space-y-4">
            <p className="text-white/70 leading-relaxed">{description}</p>
            {metrics && (
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <p className="text-sm font-medium text-green-400">{metrics}</p>
              </div>
            )}
          </div>

          {note && (
            <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-white/80">
              <Info className="w-4 h-4 mt-0.5 text-primary shrink-0" />
              <p>{note}</p>
            </div>
          )}

          {/* README + Specs */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* README */}
            {readme.length > 0 && (
              <section className="md:col-span-3 space-y-6">
                <h4 className="text-sm uppercase tracking-widest text-primary">
                  {t.readme}
                </h4>
                {readme.map((section) => (
                  <div key={section.title} className="space-y-2">
                    <h5 className="text-lg font-semibold text-white">
                      {section.title}
                    </h5>
                    {section.text && (
                      <p className="text-white/70 leading-relaxed">{section.text}</p>
                    )}
                    {section.items && (
                      <ul className="space-y-2">
                        {section.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-white/70 leading-relaxed"
                          >
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* Specs */}
            <aside className="md:col-span-2 space-y-6">
              {specs.length > 0 && (
                <section className="space-y-4">
                  <h4 className="text-sm uppercase tracking-widest text-primary">
                    {t.specs}
                  </h4>
                  <dl className="rounded-xl border border-white/10 bg-white/5 divide-y divide-white/10">
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex justify-between gap-4 px-4 py-3 text-sm"
                      >
                        <dt className="text-white/50">{spec.label}</dt>
                        <dd className="text-white text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {technologies.length > 0 && (
                <section className="space-y-3">
                  <h4 className="text-sm uppercase tracking-widest text-primary">
                    {t.tech}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-2xl"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </aside>
          </div>

          {/* Actions */}
          {(demoUrl || githubUrl) && (
            <div className="flex flex-wrap justify-center gap-4 pt-2 border-t border-white/10">
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-black font-medium hover:brightness-110 transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.demo}
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/20 text-white hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                >
                  <Github className="w-4 h-4" />
                  {t.code}
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-1200 flex items-center justify-center p-4 bg-black/95 cursor-zoom-out animate-[modalFade_0.2s_ease-out]"
          onClick={(e) => {
            e.stopPropagation();
            setLightbox(null);
          }}
        >
          <button
            aria-label={t.close}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightbox}
            alt={title}
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}
    </div>,
    document.body
  );
}
