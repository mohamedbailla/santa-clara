"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type Locale, translations } from "./i18n";

interface LanguageStore {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof translations.es;
}

export const useLanguage = create<LanguageStore>()(
  persist(
    (set, get) => ({
      locale: "es" as Locale,
      setLocale: (locale: Locale) =>
        set({ locale, t: translations[locale] }),
      t: translations.es,
    }),
    {
      name: "santaclara-locale",
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.t = translations[state.locale];
        }
      },
    }
  )
);
