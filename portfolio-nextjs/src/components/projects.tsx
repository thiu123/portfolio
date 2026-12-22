"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRightIcon, GithubLogoIcon } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/section-heading";
import { TechChip } from "@/components/tech-chip";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp } from "@/lib/motion-variants";
import { GITHUB_URL } from "@/lib/site";
import type { Translation } from "@/lib/i18n/dictionaries";

interface Project {
  id: keyof Translation["projects"]["items"];
  image: string;
  technologies: readonly string[];
  githubUrl: string;
  /** Only set when a deployed demo exists, separate from the repository */
  liveUrl?: string;
}

const projects: readonly Project[] = [
  {
    id: "book-store",
    image: "/book_store.jpg",
    technologies: ["Nuxt 3", "TypeScript", "Pinia", "Tailwind CSS", "NestJS", "MongoDB", "Redis", "Socket.IO", "Gemini API"],
    githubUrl: "https://github.com/thiu123/project_final",
  },
  {
    id: "realtime-chat",
    image: "/realtime_chat.jpg",
    technologies: ["Next.js", "TypeScript", "Zustand", "NestJS", "Socket.IO", "WebRTC", "MySQL", "TypeORM", "Docker"],
    githubUrl: "https://github.com/thiu123/realtime-chat",
  },
];

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-content">
        <SectionHeading
          id="projects-title"
          title={t.projects.title}
          count={projects.length}
          subtitle={t.projects.subtitle}
        />

        {/* One project per row: full-width screenshot, 7/5 text split below */}
        <div className="grid grid-cols-1 gap-16 md:gap-20">
          {projects.map((project) => {
            const copy = t.projects.items[project.id];
            const primaryUrl = project.liveUrl ?? project.githubUrl;

            return (
              <motion.article
                key={project.id}
                className="group"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {/* Screenshot framed in a minimal browser window */}
                <Link
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden
                  className="card card-hover block overflow-hidden"
                >
                  <div className="flex h-8 items-center gap-1.5 border-b border-border px-4">
                    <span className="window-dot" />
                    <span className="window-dot" />
                    <span className="window-dot" />
                  </div>
                  <div className="relative aspect-[16/10] bg-bg-subtle md:aspect-[2/1]">
                    <Image
                      src={project.image}
                      alt={copy.title}
                      fill
                      sizes="(min-width: 1120px) 1056px, 100vw"
                      className="photo-muted object-cover object-top group-hover:[filter:none]"
                    />
                  </div>
                </Link>

                <div className="mt-6 grid grid-cols-1 gap-x-10 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <div className="flex items-start justify-between gap-6">
                      <h3 className="text-xl font-semibold tracking-[-0.015em] md:text-2xl">
                        <Link
                          href={primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline hover:decoration-1 hover:underline-offset-4"
                        >
                          {copy.title}
                        </Link>
                      </h3>
                      <ArrowUpRightIcon
                        aria-hidden
                        className="mt-1 size-5 shrink-0 text-fg-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg md:hidden"
                      />
                    </div>

                    <p className="mt-3 max-w-[60ch] leading-relaxed text-fg-dim">
                      {copy.description}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <ul className="mt-5 flex flex-wrap gap-2 md:mt-5">
                      {project.technologies.map((tech) => (
                        <TechChip key={tech} name={tech} />
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
                      {project.liveUrl && (
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline inline-flex items-center gap-1.5"
                        >
                          {t.projects.live}
                          <ArrowUpRightIcon aria-hidden className="size-3.5" />
                        </Link>
                      )}
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1.5 text-fg-dim hover:text-fg"
                      >
                        <GithubLogoIcon aria-hidden className="size-4" />
                        {t.projects.source}
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 border-t border-border pt-8 md:mt-20"
        >
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-2 font-medium"
          >
            {t.projects.viewAll}
            <ArrowUpRightIcon aria-hidden className="size-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
