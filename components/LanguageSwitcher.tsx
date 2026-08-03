"use client";

import { useLanguage } from "@/lib/language-store";
import { LOCALES } from "@/lib/i18n";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      {LOCALES.map((l) => (
        <button
          key={l.code}
          onClick={() => setLocale(l.code)}
          aria-label={l.label}
          className={`
            flex items-center gap-1.5 px-2 py-1 rounded-full text-sm font-medium transition-all
            ${locale === l.code
              ? "bg-[#0F2942] text-white"
              : "text-[#0F2942]/70 hover:bg-[#0F2942]/10"
            }
          `}
        >
          <span>{l.flag}</span>
          {!compact && <span className="hidden sm:inline">{l.code.toUpperCase()}</span>}
        </button>
      ))}
    </div>
  );
}
