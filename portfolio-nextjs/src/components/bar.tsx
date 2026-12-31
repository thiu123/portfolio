"use client";

import { useEffect, useRef } from "react";
import { OWNER_NAME } from "@/lib/site";

/** Clear over the river, deep blue under it, paper everywhere else. */
export function Bar() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const voyage = document.getElementById("top")!;
    const deep = document.getElementById("approach")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const height = ref.current!.offsetHeight;
      const { top, bottom } = deep.getBoundingClientRect();
      const inside = top < height / 2 && bottom > height + 1;
      ref.current!.dataset.over = inside ? "deep" : voyage.getBoundingClientRect().bottom > height && !still.matches ? "river" : "paper";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header ref={ref} className="bar" data-over="river">
      <nav aria-label="Main" className="wrap">
        <a href="#top" className="brand">{OWNER_NAME}</a>
        <ul>
          <li><a href="#journey">Journey</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
