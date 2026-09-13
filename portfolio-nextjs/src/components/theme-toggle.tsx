"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = theme !== "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? t.nav.toggleTheme : t.nav.toggleThemeDark}
      title={isDark ? t.nav.toggleTheme : t.nav.toggleThemeDark}
      className={`inline-flex h-9 w-9 items-center justify-center border-technical text-secondary transition-colors hover:border-[var(--color-accent)] hover:text-accent ${className}`}
    >
      {/* Render a stable placeholder until the stored theme is known */}
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  );
}
