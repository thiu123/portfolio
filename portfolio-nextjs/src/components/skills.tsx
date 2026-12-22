"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { TECH_COLORS, TECH_ICONS } from "@/lib/tech-icons";
import type { Translation } from "@/lib/i18n/dictionaries";

const primary = ["Vue.js", "Nuxt.js", "TypeScript", "JavaScript"] as const;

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

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="bg-paper-2 py-20 lg:py-28">
        <div className="container-content grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="skills-title" className="type-section">
              {t.skills.title}
            </h2>
            <p className="type-lead mt-4 max-w-[34ch]">{t.skills.subtitle}</p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-body text-md font-semibold">{t.skills.primary}</h3>
            <ul data-stagger className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {primary.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-4 border-t border-rule py-4 font-display text-[clamp(1.625rem,1.2vw+1.2rem,2.25rem)] font-medium leading-tight tracking-(--tracking-title)"
                >
                  <span aria-hidden className="text-[0.72em]" style={{ color: TECH_COLORS[name] }}>
                    {TECH_ICONS[name]}
                  </span>
                  {name}
                </li>
              ))}
            </ul>

            <h3 className="mt-12 font-body text-md font-semibold">
              {t.skills.secondary}
            </h3>
            <ul data-stagger className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
              {secondary.map((name) => (
                <li key={name} className="flex items-center gap-2.5 text-lg">
                  <span aria-hidden className="shrink-0" style={{ color: TECH_COLORS[name] }}>
                    {TECH_ICONS[name]}
                  </span>
                  {name}
                </li>
              ))}
            </ul>

            <dl className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {supporting.map((group) => (
                <div key={group.id}>
                  <dt className="text-sm font-semibold">
                    {t.skills.categories[group.id]}
                  </dt>
                  <dd className="mt-2 text-sm text-muted">
                    <ul data-stagger className="flex flex-wrap gap-x-4 gap-y-2">
                      {group.skills.map((name) => (
                        <li key={name} className="flex items-center gap-1.5">
                          <span aria-hidden className="shrink-0 text-base" style={{ color: TECH_COLORS[name] ?? "var(--color-ink)" }}>
                            {TECH_ICONS[name]}
                          </span>
                          {name}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
