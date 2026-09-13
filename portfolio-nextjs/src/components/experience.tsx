"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer, EASE, STAGGER } from "@/lib/motion-variants";
import { ScrollProgressRail } from "@/components/scroll-progress-rail";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import type { Translation } from "@/lib/i18n/dictionaries";
import {
  SiVuedotjs,
  SiNuxtdotjs,
  SiTypescript,
  SiTailwindcss,
  SiReact,
  SiRedux,
  SiSass,
  SiNextdotjs,
  SiVuetify,
} from "react-icons/si";
import React from "react";

const techIcons: Record<string, React.ReactNode> = {
  VueJS: <SiVuedotjs />,
  NuxtJS: <SiNuxtdotjs />,
  TypeScript: <SiTypescript />,
  "Tailwind CSS": <SiTailwindcss />,
  React: <SiReact />,
  Redux: <SiRedux />,
  Sass: <SiSass />,
  NextJS: <SiNextdotjs />,
  Vuetify: <SiVuetify />,
  Pinia: <SiVuedotjs />,
};

const experiences = [
  {
    id: "smart-digitech",
    company: "Smart Digitech",
    technologies: [
      "VueJS",
      "NuxtJS",
      "TypeScript",
      "Tailwind CSS",
      "React",
      "Redux",
      "Sass",
      "NextJS",
    ],
  },
  {
    id: "ploggvn",
    company: "PloggVN",
    technologies: [
      "VueJS",
      "NuxtJS",
      "TypeScript",
      "Tailwind CSS",
      "Vuetify",
      "Pinia",
    ],
  },
] as const satisfies readonly {
  id: keyof Translation["experience"]["items"];
  company: string;
  technologies: readonly string[];
}[];

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  return (
    <section id="experience" className="section-padding border-b-technical">
      <div className="container-content">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading
            index={t.experience.index}
            label={t.experience.label}
            title={t.experience.title}
            subtitle={t.experience.subtitle}
            size="xl"
          />

          <div ref={listRef} className="relative pl-0 md:pl-8">
            <ScrollProgressRail targetRef={listRef} />

            {experiences.map((exp, index) => {
              const copy = t.experience.items[exp.id];

              return (
                <motion.div
                  key={exp.id}
                  variants={fadeUp}
                  transition={{ delay: index * 0.15 }}
                  className={`grid grid-cols-1 gap-6 pb-10 mb-10 md:grid-cols-4 ${
                    index < experiences.length - 1 ? "border-b-technical" : ""
                  }`}
                >
                  <div className="md:col-span-1">
                    <p className="text-mono text-sm text-muted whitespace-nowrap">
                      {copy.period}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 md:col-span-3">
                    <h4 className="text-2xl font-bold">
                      {copy.role}{" "}
                      <span className="text-muted font-normal">@</span>{" "}
                      <span className="text-accent">{exp.company}</span>
                    </h4>

                    <motion.div
                      className="flex flex-col gap-2"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: {},
                        visible: {
                          transition: { staggerChildren: STAGGER / 2 },
                        },
                      }}
                    >
                      {copy.description.map((line, lineIndex) => (
                        <motion.p
                          key={lineIndex}
                          className="text-secondary"
                          variants={{
                            hidden: { opacity: 0, x: -8 },
                            visible: {
                              opacity: 1,
                              x: 0,
                              transition: { duration: 0.4, ease: EASE },
                            },
                          }}
                        >
                          {line}
                        </motion.p>
                      ))}
                    </motion.div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <motion.span
                          key={tech}
                          className="text-mono inline-flex items-center gap-2 border-technical px-2.5 py-1 text-xs"
                          whileHover={
                            !shouldReduceMotion
                              ? { borderColor: "var(--color-accent)" }
                              : {}
                          }
                          transition={{ duration: 0.15 }}
                        >
                          {techIcons[tech] && (
                            <span className="flex items-center text-sm">
                              {techIcons[tech]}
                            </span>
                          )}
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
