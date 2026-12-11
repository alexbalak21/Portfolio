import type { Language } from "@context/languageContextValue";

// Category keys are used for filtering (they never change with the language);
// only the label shown to the visitor is translated.
const labels: Record<string, Record<Language, string>> = {
  All: { en: "All", fr: "Tous" },
  "Web Apps": { en: "Web Apps", fr: "Applications Web" },
  "UI Components": { en: "UI Components", fr: "Composants UI" },
  "Full Stack": { en: "Full Stack", fr: "Full Stack" },
  Frontend: { en: "Frontend", fr: "Frontend" },
};

export const categoryLabel = (category: string, lang: Language): string =>
  labels[category]?.[lang] ?? category;
