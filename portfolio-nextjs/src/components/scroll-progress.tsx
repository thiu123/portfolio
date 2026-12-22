"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Reading progress along the bottom edge of the nav. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const reduce = useReducedMotion();

  return (
    <motion.span
      aria-hidden
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left"
      style={{
        scaleX: reduce ? scrollYProgress : smooth,
        background: "var(--color-accent)",
      }}
    />
  );
}
