"use client";

import gsap from "gsap";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
import type { Translation } from "@/lib/i18n/dictionaries";

const experiences = [
  {
    id: "smart-digitech",
    company: "Smart Digitech",
    technologies: ["Nuxt 3", "Vue 3", "TypeScript", "Pinia", "Tailwind CSS", "Ant Design Vue", "Git"],
  },
  {
    id: "ploggvn",
    company: "PloggVN",
    technologies: ["Vue.js", "Nuxt", "Vuetify 3", "JavaScript", "Git"],
  },
] as const satisfies readonly {
  id: keyof Translation["experience"]["items"];
  company: string;
  technologies: readonly string[];
}[];

// The ecommerce dashboard at Smart Digitech, measured from its repository
const stats = [
  { key: "code", value: 91, prefix: "~", suffix: "%" },
  { key: "components", value: 382 },
  { key: "routes", value: 71 },
  { key: "apiCalls", value: 373 },
] as const satisfies readonly {
  key: keyof Translation["experience"]["stats"];
  value: number;
  prefix?: string;
  suffix?: string;
}[];

/** Server-rendered with the final numbers; they count up once when they arrive. */
function DashboardStats() {
  const { t } = useLanguage();
  const ref = useScrollMotion<HTMLDListElement>((list) => {
    gsap.from(list.querySelectorAll("[data-count-up]"), {
      textContent: 0,
      snap: { textContent: 1 },
      duration: 1.2,
      ease: "power2.out",
      stagger: 0.1,
      scrollTrigger: { trigger: list, start: "top 85%" },
    });
  });

  return (
    <dl ref={ref} className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.key} className="flex flex-col-reverse justify-end gap-2">
          <dt className="max-w-[18ch] text-sm leading-snug text-muted">
            {t.experience.stats[stat.key]}
          </dt>
          <dd className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-none tracking-(--tracking-display) tabular-nums">
            {"prefix" in stat && <span className="text-accent">{stat.prefix}</span>}
            <span data-count-up>{stat.value}</span>
            {"suffix" in stat && <span className="text-accent">{stat.suffix}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section"
    >
      <div className="container-content">
        <SectionHeading
          id="experience-title"
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <ol className="pipeline">
          {experiences.map((exp) => {
            const copy = t.experience.items[exp.id];

            return (
              <li
                key={exp.id}
                className="pipeline-stage grid gap-x-8 gap-y-8 border-t border-rule py-10 last:pb-0 lg:grid-cols-12 lg:py-14"
              >
                <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
                  <h3 className="type-title">{exp.company}</h3>
                  <p className="mt-1 text-ink-2">{copy.role}</p>
                  <p className="tabular-nums text-muted">{copy.period}</p>
                  <p className="mt-5 max-w-[32ch] text-sm text-muted">
                    {exp.technologies.join(", ")}
                  </p>
                </div>

                <div className="space-y-10 lg:col-span-8">
                  {exp.id === "smart-digitech" && <DashboardStats />}
                  {copy.groups.map((group) => (
                    <div key={group.title} className="reveal">
                      {group.title && (
                        <h4 className="mb-3 text-[1.1875rem] font-semibold leading-snug">
                          {group.title}
                        </h4>
                      )}
                      <ul className="max-w-[68ch] list-disc space-y-2.5 pl-5 text-ink-2 marker:text-muted">
                        {group.points.map((line) => (
                          <li key={line} className="pl-1">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
