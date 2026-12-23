"use client";

import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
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
          split="third"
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
