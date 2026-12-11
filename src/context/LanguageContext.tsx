import { useEffect, useState, type ReactNode } from 'react';
import { LanguageContext, type Language } from './languageContextValue';

// Saved choice first, then the browser language, otherwise English
const detectLanguage = (): Language => {
  try {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    /* ignore */
  }
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>(detectLanguage);

  // Keep <html lang="..."> in sync (accessibility + SEO)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSetLang = (newLang: Language) => {
    try {
      localStorage.setItem('portfolio-lang', newLang);
    } catch {
      /* storage unavailable (private mode): ignore */
    }
    setLang(newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang }}>
      {children}
    </LanguageContext.Provider>
  );
};
