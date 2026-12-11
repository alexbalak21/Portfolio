import { useLanguage } from "@context/languageContextValue";

// First focusable element of the page: lets keyboard users jump past the navbar
export default function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-1300 focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-black focus:font-medium"
    >
      {lang === "fr" ? "Aller au contenu" : "Skip to content"}
    </a>
  );
}
