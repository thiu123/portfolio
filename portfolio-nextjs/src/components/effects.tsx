"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Eased wheel scrolling. Touch stays native, and so does everything when less motion is asked for. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true });
    // Capture phase, so next/link sees defaultPrevented and leaves the scroll to Lenis.
    // The skip link stays native: it has to move focus too.
    const onClick = (event: MouseEvent) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const hash = (event.target as Element).closest("a")?.getAttribute("href");
      if (!hash?.startsWith("#") || hash === "#main") return;
      event.preventDefault();
      history.pushState(null, "", hash);
      lenis.scrollTo(hash);
    };
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, []);

  return null;
}
