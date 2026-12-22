"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { TechChip, type TagTone } from "@/components/tech-chip";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";
import { TECH_ICONS } from "@/lib/tech-icons";
import type { Translation } from "@/lib/i18n/dictionaries";

interface SkillCategory {
  id: keyof Translation["skills"]["categories"];
  skills: string[];
  cell: string;
  /** The tall cell lists its items vertically to use the extra height */
  display: "tags" | "list";
  tone: TagTone;
}

// Bento: frameworks wide on top, languages as a tall list on the right,
// backend and tools share the second row.
const skillCategories: SkillCategory[] = [
  {
    id: "frameworks",
    skills: ["React", "Next.js", "Vue.js", "Nuxt.js", "Pinia", "Zustand", "Redux", "Chart.js"],
    cell: "md:col-span-2 bg-surface",
    display: "tags",
    tone: "blue",
  },
  {
    id: "languages",
    skills: [
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Sass",
      "Bootstrap",
    ],
    cell: "md:row-span-2 bg-bg-subtle",
    display: "list",
    tone: "neutral",
  },
  {
    id: "backend",
    skills: ["Node.js", "NestJS", "Express", "MySQL", "TypeORM", "MongoDB", "Redis",
      "Socket.IO", "WebRTC", "REST APIs", "JWT", "OAuth 2.0"],
    cell: "bg-surface",
    display: "tags",
    tone: "yellow",
  },
  {
    id: "tools",
    skills: [
      "Shadcn/ui",
      "Ant Design",
      "Vuetify",
      "Framer Motion",
      "Vite",
      "Jest",
      "Git",
      "GitHub",
      "Docker",
      "SEO",
      "Responsive Design",
    ],
    cell: "bg-surface",
    display: "tags",
    tone: "green",
  },
];

const totalSkills = skillCategories.reduce(
  (sum, category) => sum + category.skills.length,
  0
);

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-content">
        <SectionHeading
          id="skills-title"
          title={t.skills.title}
          count={totalSkills}
          subtitle={t.skills.subtitle}
        />

        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={fadeUp}
              className={`rounded-card border border-border p-6 shadow-[var(--shadow-soft)] md:p-8 ${category.cell}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-[-0.01em]">
                  {t.skills.categories[category.id]}
                </h3>
                <span className="text-sm text-fg-faint">
                  {category.skills.length}
                </span>
              </div>

              {category.display === "list" ? (
                <ul className="mt-5 divide-y divide-border">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-3 py-2.5 text-[0.9375rem]"
                    >
                      <span
                        aria-hidden
                        className="flex size-7 items-center justify-center rounded-[8px] border border-border bg-surface text-sm text-fg-dim"
                      >
                        {TECH_ICONS[skill]}
                      </span>
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <TechChip key={skill} name={skill} tone={category.tone} />
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
