import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Id of the <h2>, referenced by the section's aria-labelledby */
  id: string;
  title: string;
  subtitle?: ReactNode;
  /** Column split of the content below, so the summary lines up with it */
  split?: "half" | "third";
  /** Bottom margin; the first section sits tighter than the rest */
  className?: string;
}

/** Section title with its one-line summary on the same baseline. */
export function SectionHeading({
  id,
  title,
  subtitle,
  split = "half",
  className = "mb-10 md:mb-12",
}: SectionHeadingProps) {
  return (
    <header
      className={`reveal grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-baseline ${className}`}
    >
      <h2
        id={id}
        className={`type-section ${split === "half" ? "lg:col-span-6" : "lg:col-span-4"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`type-lead max-w-[60ch] ${split === "half" ? "lg:col-span-6" : "lg:col-span-8"}`}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
