"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { LANGUAGES, dictionaries } from "@/lib/i18n/dictionaries";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex h-9 items-center gap-0.5 rounded-button border border-border bg-surface p-0.5 ${className}`}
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
            className={`h-full rounded-[7px] px-2 text-xs font-semibold transition-colors ${
              active ? "bg-bg-subtle text-fg" : "text-fg-dim hover:text-fg"
            }`}
          >
            {dictionaries[code].meta.label}
          </button>
        );
      })}
    </div>
  );
}
