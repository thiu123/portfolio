"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// autoToggle: pauses while the mobile menu sets overflow hidden on <html>.
// Lenis honours prefers-reduced-motion by itself.
const OPTIONS = { autoToggle: true };

/**
 * In-page links glide through Lenis. The native jump is cancelled so the two
 * don't fight over the scroll position. The skip link (#main) stays native,
 * because it has to move keyboard focus at once.
 */
function AnchorLinks() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element).closest?.('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#main") return;

      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      history.pushState(history.state, "", hash);
      // A short wait lets the mobile menu close and autoToggle restart Lenis.
      // scroll-padding-top keeps the section clear of the sticky nav.
      setTimeout(() => lenis.scrollTo(target), 60);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis root options={OPTIONS}>
      <AnchorLinks />
      {children}
    </ReactLenis>
  );
}
