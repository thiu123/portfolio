import type { ReactNode } from "react";

interface MarqueeProps {
  /** The <li> items of one loop; they are rendered twice */
  children: ReactNode;
  className?: string;
}

/**
 * One slow band that loops its items. The list renders twice and each copy
 * slides by its own width, so the loop never shows a gap. Decorative only:
 * callers repeat content that exists elsewhere on the page, so it is hidden
 * from screen readers.
 */
export function Marquee({ children, className = "" }: MarqueeProps) {
  return (
    <div aria-hidden className={`marquee ${className}`}>
      <ul className="marquee-track">{children}</ul>
      <ul className="marquee-track">{children}</ul>
    </div>
  );
}
