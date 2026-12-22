"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP scroll effects, opted into with data attributes. Set up after mount, so
 * without script the content is simply there; skipped for reduced motion.
 *
 * data-grow     the element scales up to full size as it scrolls into view
 * data-stagger  the list's items rise in one after another, once
 */
export function ScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-grow]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.92 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((list) => {
        gsap.from(list.children, {
          opacity: 0,
          y: 12,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.05,
          scrollTrigger: { trigger: list, start: "top bottom", once: true },
        });
      });
    });

    return () => media.revert();
  }, []);

  return null;
}
