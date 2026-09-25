"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";

interface SectionHeadingProps {
  /** Id of the <h2>, referenced by the section's aria-labelledby */
  id: string;
  title: string;
  /** Optional item count rendered as a quiet pill beside the title */
  count?: number;
  subtitle?: ReactNode;
  className?: string;
}

/** Clear, calm section headline so each block announces what it shows. */
export function SectionHeading({
  id,
  title,
  count,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.header
      className={`mb-12 md:mb-16 ${className}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.h2
        id={id}
        variants={fadeUp}
        className="flex items-center gap-3"
      >
        <span className="heading-section">{title}</span>
        {count !== undefined && (
          <span
            aria-hidden
            className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-sm font-medium text-fg-dim"
          >
            {count}
          </span>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-[56ch] text-base leading-relaxed text-fg-dim md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  );
}
