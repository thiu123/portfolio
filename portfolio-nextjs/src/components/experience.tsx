"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { TechChip } from "@/components/tech-chip";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp } from "@/lib/motion-variants";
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
          count={experiences.length}
          subtitle={t.experience.subtitle}
        />

        <ol className="border-t border-border">
          {experiences.map((exp) => {
            const copy = t.experience.items[exp.id];

            return (
              <motion.li
                key={exp.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="grid grid-cols-1 gap-6 border-b border-border py-10 md:grid-cols-12 md:gap-12 md:py-14"
              >
                <div className="md:sticky md:top-28 md:col-span-4 md:self-start">
                  <p className="text-sm text-fg-dim">{copy.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">
                    {exp.company}
                  </h3>
                  <p className="mt-1.5 text-fg-dim">{copy.role}</p>
                </div>

                <div className="md:col-span-8">
                  <div className="space-y-8">
                    {copy.groups.map((group) => (
                      <div key={group.title}>
                        {group.title && (
                          <h4 className="mb-3.5 font-semibold">{group.title}</h4>
                        )}
                        <ul className="space-y-3.5">
                          {group.points.map((line) => (
                            <li
                              key={line}
                              className="flex gap-4 leading-relaxed text-fg-dim md:text-[1.0625rem]"
                            >
                              <span
                                aria-hidden
                                className="mt-[0.7em] size-1 shrink-0 rounded-full bg-fg-faint"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-7 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <TechChip key={tech} name={tech} />
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
