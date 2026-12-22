"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { LANGUAGES, dictionaries } from "@/lib/i18n/dictionaries";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center ${className}`}
      role="group"
      aria-label="Language"
    >
      {LANGUAGES.map((code) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            title={dictionaries[code].meta.name}
            className={`h-11 min-w-9 rounded-control px-2 text-sm transition-colors duration-200 ${
              active ? "font-semibold text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {dictionaries[code].meta.label}
          </button>
        );
      })}
    </div>
  );
}
