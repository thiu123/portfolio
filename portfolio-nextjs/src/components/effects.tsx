"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Keep to real time: with smoothing on, a slow device plays everything in slow motion
gsap.ticker.lagSmoothing(0);

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Eased wheel scrolling, on GSAP's clock so there is one frame loop. Touch stays native. */
export function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    // Starts the intro (globals.css) once the start-up work is out of its way
    const ready = window.setTimeout(() => {
      document.documentElement.dataset.ready = "";
    }, 100);
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis();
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
    const tick = (time: number) => lenis.raf(time * 1000);
    // Text swaps and late images move the sections; the triggers have to follow
    let timer = 0;
    const sizes = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    sizes.observe(document.body);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    return () => {
      clearTimeout(ready);
      window.removeEventListener("click", onClick, true);
      gsap.ticker.remove(tick);
      clearTimeout(timer);
      sizes.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
