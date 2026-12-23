"use client";

import { useEffect, useRef } from "react";

/**
 * Shrinks the hero name into the nav brand as the page scrolls. The name already
 * travels up at scroll speed, so only its scale has to change on the way.
 * Skipped with reduced motion and when the name wraps onto two lines.
 */
export function useFlyingName() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const name = ref.current;
    const brand = document.querySelector<HTMLElement>("[data-brand]");
    if (!name || !brand) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const reset = () => {
      name.style.cssText = "";
      brand.style.opacity = "";
    };

    const update = () => {
      const size = parseFloat(getComputedStyle(name).fontSize);
      if (reduced.matches || name.offsetHeight > size * 1.5) return reset();

      const scale = brand.offsetWidth / name.offsetWidth;
      // Layout positions, which the transform does not disturb
      const top = name.getBoundingClientRect().top + window.scrollY;
      const target =
        brand.getBoundingClientRect().top +
        (brand.offsetHeight - name.offsetHeight * scale) / 2;
      const progress = Math.min(window.scrollY / (top - target), 1);

      name.style.transformOrigin = "left top";
      name.style.transform = `scale(${1 + (scale - 1) * progress})`;
      // Above the nav only for the last stretch, so it never covers the menu
      name.style.position = "relative";
      name.style.zIndex = progress > 0.6 ? "calc(var(--z-nav) + 1)" : "";
      name.style.visibility = progress === 1 ? "hidden" : "";
      brand.style.opacity = progress === 1 ? "1" : "0";
    };

    update();
    // Width changes when the web font arrives
    document.fonts.ready.then(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reset();
    };
  }, []);

  return ref;
}
