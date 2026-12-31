"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { useScrollMotion } from "@/hooks/use-scroll-motion";

/** One span per word for GSAP to move. Split in JSX, so React keeps owning the text. */
export function Words({ text, clip = false }: { text: string; clip?: boolean }) {
  return text.split(" ").map((word, i) => (
    <span key={`${text}-${i}`}>
      {i > 0 && " "}
      {/* Clips top and bottom only, with padding, so Vietnamese marks and horns stay whole */}
      <span
        className={
          clip
            ? "-my-[0.2em] inline-block overflow-y-clip py-[0.2em] align-bottom"
            : undefined
        }
      >
        <span data-word className="inline-block origin-left">
          {word}
        </span>
      </span>
    </span>
  ));
}

/** Oversized section title whose words rise out of their own line. */
export function Headline({
  id,
  text,
  className = "type-headline",
}: {
  id: string;
  text: string;
  className?: string;
}) {
  const ref = useScrollMotion<HTMLHeadingElement>((title) => {
    gsap.from(title.querySelectorAll("[data-word]"), {
      yPercent: 125,
      rotate: 6,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: title, start: "top 90%" },
    });
  }, text);

  return (
    <h2 ref={ref} id={id} className={className}>
      <Words text={text} clip />
    </h2>
  );
}

interface SectionHeadingProps {
  /** Id of the <h2>, referenced by the section's aria-labelledby */
  id: string;
  title: string;
  subtitle?: ReactNode;
  className?: string;
}

/** Section title with its one-line summary on the same baseline. */
export function SectionHeading({
  id,
  title,
  subtitle,
  className = "mb-10 md:mb-16",
}: SectionHeadingProps) {
  return (
    <header
      className={`grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-baseline ${className}`}
    >
      <div className="lg:col-span-7">
        <Headline id={id} text={title} />
      </div>
      {subtitle && (
        <p className="reveal type-lead max-w-[40ch] lg:col-span-5">{subtitle}</p>
      )}
    </header>
  );
}
