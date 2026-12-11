import { useEffect, useRef } from "react";
import { LanguageProvider } from "@context/LanguageContext";
import Navbar from "@components/layout/Navbar";
import Footer from "@components/layout/Footer";
import SkipLink from "@components/layout/SkipLink";
import React, { Suspense } from "react";
const Hero = React.lazy(() => import("@components/sections/Hero"));
const About = React.lazy(() => import("@components/sections/About"));
const Skills = React.lazy(() => import("@components/sections/Skills"));
const Projects = React.lazy(() => import("@components/sections/Projects"));
const Experience = React.lazy(() => import("@components/sections/Experience"));
const Testimonials = React.lazy(() => import("@components/sections/Testimonials"));
const Contact = React.lazy(() => import("@components/sections/Contact"));

export default function App() {
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      document.documentElement.classList.add("scrolling");
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        document.documentElement.classList.remove("scrolling");
      }, 700);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black">
        <SkipLink />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center" role="status" aria-live="polite">
                <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
                <span className="sr-only">Loading…</span>
              </div>
            }
          >
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Testimonials />
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
