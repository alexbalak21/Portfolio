import FadeIn from "@components/animations/FadeIn"
import { scrollToSection } from "@hooks/useScrollSpy"
import { SECTION_OFFSETS } from "@utils/offsets"
import { NAV_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from "@utils/constants.en"
import { INFO } from "@data/english/info.en"
import { FOOTER } from "@data/english/footer.en"
import { NAV_LINKS as NAV_LINKS_FR } from "@data/french/navigation.fr"
import { INFO as INFO_FR } from "@data/french/info.fr"
import { FOOTER as FOOTER_FR } from "@data/french/footer.fr"
import { useLanguage } from "@context/languageContextValue"

import { Dribbble, Github, Heart, Linkedin, Mail, MapPin, Twitter } from "lucide-react"

export default function Footer() {
  const { lang } = useLanguage();
  const navLinks = lang === 'fr' ? NAV_LINKS_FR : NAV_LINKS;
  const info = lang === 'fr' ? INFO_FR : INFO;
  const footerText = lang === 'fr' ? FOOTER_FR : FOOTER;
  const rights = lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.';

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    dribbble: Dribbble
  }

  return (
    <footer className="relative bg-black overflow-hidden border-t border-white/10">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl" />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Column 1 — Contact Info */}
          <FadeIn delay={0}>
            <div>
              <h3 className="text-3xl font-bold bg-linear-to-r from-primary/80 via-primary to-primary/80 bg-clip-text text-transparent mb-4">
                {PERSONAL_INFO.name.split(' ')[0]}
              </h3>

              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                {footerText.subtitle}
              </p>

              <div className="space-y-3">

                {/* Email */}
                <a
                  href={`mailto:${info.email}`}
                  className="group flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-white/70 text-sm group-hover:text-white transition-colors">
                    {info.email}
                  </span>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-white/70 text-sm">
                    {info.location}
                  </span>
                </div>

              </div>
            </div>
          </FadeIn>

          {/* Column 2 — Quick Links */}
          <FadeIn delay={100}>
            <div>
              <h4 className="text-white font-semibold mb-6 text-lg">{footerText.quick_links}</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id, SECTION_OFFSETS[link.id] || 110, 600)}
                      className="group flex items-center gap-2 text-white/60 hover:text-primary transition-all duration-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-primary group-hover:w-2 transition-all duration-300" />
                      <span className="text-sm">{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Column 3 — Social */}
          <FadeIn delay={200}>
            <div>
              <h4 className="text-white font-semibold mb-6 text-lg">{footerText.connect_with_me}</h4>

              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                {footerText.connect_subtitle}
              </p>

              <div className="flex flex-wrap gap-3">
                {Object.entries(SOCIAL_LINKS).map(([platform, url]) => {
                  const Icon = socialIcons[platform as keyof typeof socialIcons];
                  return Icon ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Connect on ${platform}`}
                      className="group relative p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-white/60 hover:text-primary transition-colors duration-300" />
                      <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/5 rounded-xl duration-300 pointer-events-none" />
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </FadeIn>

        </div>

        {/* Bottom Section */}
        <FadeIn delay={300}>
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/50 text-sm">
                &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. {rights}
              </p>

              <p className="flex items-center gap-2 text-white/50 text-sm">
                {footerText.build_with} <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" /> {footerText.using} React, TypeScript, Tailwind CSS
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>

  )
}
