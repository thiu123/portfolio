"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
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

  /** The new theme spreads out from the button where the browser can do it */
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const apply = () => setTheme(isDark ? "light" : "dark");
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return apply();
    }

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    document.startViewTransition(() => flushSync(apply)).ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0 at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 550,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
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
