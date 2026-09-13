"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";
import { TiltCard } from "@/components/tilt-card";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import type { Translation } from "@/lib/i18n/dictionaries";
import {
  SiHtml5,
  SiVuedotjs,
  SiNuxtdotjs,
  SiCss3,
  SiNestjs,
  SiNodedotjs,
  SiMongodb,
} from "react-icons/si";
import React from "react";

const techIcons: Record<string, React.ReactNode> = {
  HTML: <SiHtml5 />,
  CSS: <SiCss3 />,
  VueJS: <SiVuedotjs />,
  NuxtJS: <SiNuxtdotjs />,
  MongoDB: <SiMongodb />,
  NestJS: <SiNestjs />,
  NodeJS: <SiNodedotjs />,
};

const projects = [
  {
    id: "book-store",
    image: "/book_store.png",
    technologies: ["MongoDB", "NuxtJS", "NestJS", "NodeJS"],
    liveUrl: "https://github.com/thiu123/project_final",
    githubUrl: "https://github.com/thiu123/project_final",
  },
  {
    id: "pokemon-game",
    image: "/pokemon-minimalism-pixel-art-wallpaper-preview.jpg",
    technologies: ["HTML", "CSS", "VueJS"],
    liveUrl: "https://preeminent-hotteok-a27fd7.netlify.app/",
    githubUrl: "https://github.com/thiu123/Pokemon_Game",
  },
] as const satisfies readonly {
  id: keyof Translation["projects"]["items"];
  image: string;
  technologies: readonly string[];
  liveUrl: string;
  githubUrl: string;
}[];

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section-padding border-b-technical">
      <div className="container-content">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading
            index={t.projects.index}
            label={t.projects.label}
            title={t.projects.title}
            subtitle={t.projects.subtitle}
            action={
              <Link
                href="https://github.com/thiu123"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-accent no-underline hover:underline"
              >
                {t.projects.viewAll}
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              const copy = t.projects.items[project.id];

              return (
                <motion.div
                  key={project.id}
                  variants={fadeUp}
                  transition={{ delay: index * 0.15 }}
                >
                  <TiltCard className="border-technical bg-raised flex h-full flex-col overflow-hidden">
                    <div
                      className="relative h-[240px] overflow-hidden border-b-technical"
                      style={{ backgroundColor: "var(--color-media-bg)" }}
                    >
                      <Image
                        src={project.image}
                        alt={copy.title}
                        fill
                        className="object-contain grayscale transition-all duration-500 hover:grayscale-0"
                      />
                    </div>

                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-mono inline-flex items-center gap-2 border-technical px-2.5 py-1 text-xs"
                          >
                            {techIcons[tech] && (
                              <span className="flex items-center text-sm">
                                {techIcons[tech]}
                              </span>
                            )}
                            {tech}
                          </span>
                        ))}
                      </div>

                      <h4 className="text-2xl font-bold">{copy.title}</h4>
                      <p className="text-secondary flex-1">
                        {copy.description}
                      </p>

                      <div className="flex items-center gap-4 pt-2 border-t-technical">
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary no-underline transition-colors hover:text-accent"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {t.projects.live}
                        </Link>
                        <Link
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary no-underline transition-colors hover:text-accent"
                        >
                          <Github className="h-3.5 w-3.5" />
                          {t.projects.source}
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
