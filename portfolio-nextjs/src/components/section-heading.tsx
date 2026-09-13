"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion-variants";

interface SectionHeadingProps {
  /** Two-digit chapter marker, e.g. "01" */
  index: string;
  /** Small mono label above the title */
  label: string;
  title: string;
  subtitle?: string;
  /** "xl" is reserved for the chapter openers (About / Experience) */
  size?: "default" | "xl";
  /** Optional trailing control rendered next to the title */
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  size = "default",
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.div variants={fadeUp} className={`mb-12 ${className}`}>
      {/* Index + label + hairline rule */}
      <div className="mb-5 flex items-center gap-4">
        <span className="text-mono text-xs font-semibold tracking-[0.14em] text-accent">
          [ {index} ]
        </span>
        <span className="text-mono-label">{label}</span>
        <span
          aria-hidden
          className="h-px flex-1"
          style={{ backgroundColor: "var(--color-border)" }}
        />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2
          className={
            size === "xl" ? "text-section-heading-xl" : "text-section-heading"
          }
        >
          {title}
          <span className="text-accent">.</span>
        </h2>
        {action}
      </div>

      {/* Accent underscore — the visual anchor of each chapter */}
      <div
        aria-hidden
        className="mt-5 h-[3px] w-[72px]"
        style={{ backgroundColor: "var(--color-accent)" }}
      />

      {subtitle && (
        <p className="text-body-large text-secondary mt-5 max-w-[52ch]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
