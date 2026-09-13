"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";
import { ScrambleText } from "@/components/scramble-text";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import type { Translation } from "@/lib/i18n/dictionaries";
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiNuxtdotjs,
  SiRedux,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiSass,
  SiBootstrap,
  SiVuetify,
  SiFramer,
  SiAntdesign,
} from "react-icons/si";
import { FaGitAlt } from "react-icons/fa";
import { TbApi } from "react-icons/tb";
import { MdDevices } from "react-icons/md";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  id: keyof Translation["skills"]["categories"];
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "frameworks",
    skills: [
      { name: "React", icon: <SiReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Vue.js", icon: <SiVuedotjs /> },
      { name: "Nuxt.js", icon: <SiNuxtdotjs /> },
      { name: "Redux", icon: <SiRedux /> },
      { name: "Pinia", icon: <SiVuedotjs /> },
    ],
  },
  {
    id: "languages",
    skills: [
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <SiCss3 /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Sass", icon: <SiSass /> },
      { name: "Bootstrap", icon: <SiBootstrap /> },
    ],
  },
  {
    id: "tools",
    skills: [
      { name: "Shadcn/ui", icon: <SiReact /> },
      { name: "Ant Design", icon: <SiAntdesign /> },
      { name: "Vuetify", icon: <SiVuetify /> },
      { name: "Framer Motion", icon: <SiFramer /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "REST APIs", icon: <TbApi /> },
      { name: "Responsive Design", icon: <MdDevices /> },
    ],
  },
];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-padding border-b-technical">
      <div className="container-content">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading
            index={t.skills.index}
            label={t.skills.label}
            title={t.skills.title}
            subtitle={t.skills.subtitle}
          />

          <div className="flex flex-col">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.id}
                variants={fadeUp}
                transition={{ delay: index * 0.1 }}
                className={`grid grid-cols-1 gap-4 py-6 md:grid-cols-4 md:gap-8 ${
                  index > 0 ? "border-t-technical" : ""
                }`}
              >
                <h4 className="text-mono-label md:col-span-1">
                  {t.skills.categories[category.id]}
                </h4>

                <div className="flex flex-wrap gap-2 md:col-span-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="text-mono inline-flex cursor-default items-center gap-2 border-technical px-3 py-1.5 text-xs transition-colors hover:border-[var(--color-accent)] hover:text-accent"
                    >
                      <span className="flex items-center text-sm">
                        {skill.icon}
                      </span>
                      <ScrambleText text={skill.name} />
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
