"use client";

import gsap from "gsap";
import { Headline } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { TECH_COLORS, TECH_ICONS } from "@/lib/tech-icons";
import type { Translation } from "@/lib/i18n/dictionaries";

export const primary = ["Vue.js", "Nuxt.js", "TypeScript", "JavaScript"] as const;

const secondary = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "SQL Server",
] as const;

// Everything else, set small so it can be skimmed or skipped
const supporting: readonly {
  id: keyof Translation["skills"]["categories"];
  skills: readonly string[];
}[] = [
  { id: "frameworks", skills: ["Pinia", "Zustand", "Redux", "Chart.js"] },
  {
    id: "languages",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "Sass", "Bootstrap"],
  },
  {
    id: "backend",
    skills: ["NestJS", "MySQL", "TypeORM", "Redis", "Socket.IO", "WebRTC", "REST APIs", "JWT", "OAuth 2.0"],
  },
  {
    id: "tools",
    skills: ["Shadcn/ui", "Ant Design", "Vuetify", "Framer Motion", "Vite", "Jest", "Git", "GitHub", "Docker", "SEO", "Responsive Design"],
  },
];

/** Two rows of stack names that slide against each other with the scroll. Decorative. */
function StackBanner() {
  const ref = useScrollMotion<HTMLDivElement>((banner) => {
    [...banner.children].forEach((row, i) => {
      gsap.fromTo(
        row,
        { xPercent: i ? -28 : 0 },
        {
          xPercent: i ? 0 : -28,
          ease: "none",
          scrollTrigger: { trigger: banner, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mb-16 overflow-x-clip whitespace-nowrap font-display text-[clamp(3.5rem,11vw,11rem)] font-medium leading-[1.1] tracking-[-0.045em] lg:mb-24"
    >
      <p className="w-max">{[...primary, ...primary].join("  /  ")}</p>
      <p className="w-max text-muted opacity-40">
        {[...secondary, ...secondary].join("  /  ")}
      </p>
    </div>
  );
}

export default function Skills() {
  const { t } = useLanguage();

  const cards: { title: string; skills: readonly string[] }[] = [
    { title: t.skills.primary, skills: primary },
    { title: t.skills.secondary, skills: secondary },
    ...supporting.map((group) => ({
      title: t.skills.categories[group.id],
      skills: group.skills,
    })),
  ];

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <StackBanner />
      <div className="bg-paper-2 py-20 lg:py-28">
        <div className="container-content grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Headline id="skills-title" text={t.skills.title} />
              <p className="type-lead mt-4 max-w-[34ch]">{t.skills.subtitle}</p>
            </div>
          </div>

          <ol className="space-y-6 lg:col-span-8">
            {cards.map((card, index) => (
              <li
                key={card.title}
                className="stack-card min-h-72 rounded-(--radius-media) border border-rule bg-paper px-6 pb-8"
                style={{ "--i": index } as React.CSSProperties}
              >
                {/* One title row per step, so covered cards stay readable */}
                <h3 className="flex h-11 items-center justify-between font-body text-md font-semibold">
                  {card.title}
                  <span aria-hidden className="font-mono text-sm text-muted">
                    {index + 1}/{cards.length}
                  </span>
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 font-display text-[clamp(1.0625rem,1vw+0.8rem,1.75rem)] leading-tight sm:grid-cols-3">
                  {card.skills.map((name) => (
                    <li key={name} className="flex min-w-0 items-center gap-2.5">
                      <span aria-hidden className="shrink-0" style={{ color: TECH_COLORS[name] ?? "var(--color-ink)" }}>
                        {TECH_ICONS[name]}
                      </span>
                      <span className="min-w-0 break-words">{name}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
