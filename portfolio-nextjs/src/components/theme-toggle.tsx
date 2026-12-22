"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useLanguage } from "@/components/providers/language-provider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Until mounted, assume the server default (light) so labels hydrate cleanly
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? t.nav.toggleTheme : t.nav.toggleThemeDark}
      title={isDark ? t.nav.toggleTheme : t.nav.toggleThemeDark}
      className={`icon-btn ${className}`}
    >
      {/* Render a stable placeholder until the stored theme is known */}
      {mounted ? (
        isDark ? (
          <SunIcon aria-hidden className="size-5" />
        ) : (
          <MoonIcon aria-hidden className="size-5" />
        )
      ) : (
        <span className="size-5" />
      )}
    </button>
  );
}
