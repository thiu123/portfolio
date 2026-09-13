"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { LANGUAGES, dictionaries } from "@/lib/i18n/dictionaries";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex h-9 items-center border-technical ${className}`}
      role="group"
      aria-label="Language"
    >
      {LANGUAGES.map((code, index) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            title={dictionaries[code].meta.name}
            className={`text-mono h-full px-2.5 text-xs font-semibold transition-colors ${
              index > 0 ? "border-l-technical" : ""
            } ${active ? "text-accent" : "text-secondary hover:text-fg"}`}
            style={
              active
                ? { backgroundColor: "var(--color-accent-dim)" }
                : undefined
            }
          >
            {dictionaries[code].meta.label}
          </button>
        );
      })}
    </div>
  );
}
