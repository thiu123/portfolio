"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { GITHUB_URL } from "@/lib/site";
import type { Translation } from "@/lib/i18n/dictionaries";

interface Project {
  id: keyof Translation["projects"]["items"];
  image: string;
  /** Phones crop into the screenshot instead of shrinking it; this picks the part */
  phoneCrop: string;
  technologies: readonly string[];
  /** Client, API, database: the order a request travels */
  architecture: readonly [string, string, string];
  githubUrl: string;
  /** Only set when a deployed demo exists, separate from the repository */
  liveUrl?: string;
}

const projects: readonly Project[] = [
  {
    id: "book-store",
    image: "/book_store.jpg",
    phoneCrop: "max-sm:object-[88%_0%]",
    technologies: ["Nuxt 3", "TypeScript", "Pinia", "Tailwind CSS", "PDF.js", "Socket.IO", "NestJS", "MongoDB"],
    architecture: ["Nuxt 3", "NestJS", "MongoDB"],
    githubUrl: "https://github.com/thiu123/project_final",
  },
  {
    id: "realtime-chat",
    image: "/realtime_chat_app.jpg",
    phoneCrop: "max-sm:object-[52%_0%]",
    technologies: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS", "Socket.IO", "NestJS", "MySQL", "TypeORM"],
    architecture: ["Next.js", "NestJS · Socket.IO", "MySQL"],
    githubUrl: "https://github.com/thiu123/realtime-chat",
  },
];

function ProjectShot({
  project,
  title,
  lead,
}: {
  project: Project;
  title: string;
  lead: boolean;
}) {
  return (
    // Same destination as the title link, so it stays out of the tab order
    <Link
      href={project.liveUrl ?? project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden
      className="picture group aspect-[4/5] sm:aspect-[16/10]"
    >
      <Image
        src={project.image}
        alt={title}
        width={2880}
        height={1800}
        priority={lead}
        sizes="(min-width: 1304px) 710px, (min-width: 1024px) 56vw, (min-width: 640px) 100vw, 200vw"
        className={`size-full object-cover object-top transition-[scale] duration-700 ease-out group-hover:scale-[1.02] ${project.phoneCrop}`}
      />
    </Link>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLanguage();

  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
      {project.liveUrl && (
        <Link
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          {t.projects.live}
        </Link>
      )}
      <Link
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="link"
      >
        {t.projects.source}
      </Link>
    </p>
  );
}

function ProjectTitle({ project, title }: { project: Project; title: string }) {
  return (
    <h3 className="type-section">
      <Link
        href={project.liveUrl ?? project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors duration-200 hover:text-accent"
      >
        {title}
      </Link>
    </h3>
  );
}

function Highlights({ items }: { items: readonly string[] }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {items.map((item) => (
        <li
          key={item}
          className="py-3 leading-normal"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

const layers = ["Client", "API", "Database"] as const;

/** Stacks in a narrow column and runs left to right in a wide one. */
function Architecture({ project }: { project: Project }) {
  const { t } = useLanguage();

  return (
    <div className="@container">
      <ol
        aria-label={t.projects.architecture}
        className="flex flex-col gap-2 font-mono text-sm @md:flex-row"
      >
        {project.architecture.map((name, index) => (
          <li key={name} className="contents">
            {index > 0 && (
              <span aria-hidden className="self-center text-muted @max-md:rotate-90">
                →
              </span>
            )}
            <span
              className="arch-node flex-1 rounded-(--radius-control) border px-3 py-2"
              style={{ "--i": index } as React.CSSProperties}
            >
              <span className="block text-muted">{layers[index]}</span>
              {name}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="pt-16 lg:pt-20"
    >
      <div className="container-content">
        <SectionHeading
          id="projects-title"
          title={t.projects.title}
          subtitle={t.projects.subtitle}
          className="mb-10 lg:mb-12"
        />
      </div>

      <div className="container-content space-y-20 lg:space-y-28">
        {projects.map((project, index) => {
          const copy = t.projects.items[project.id];

          return (
            <article
              key={project.id}
              className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-start"
            >
              {/* Stays beside the text when the text is the taller of the two */}
              <div className="min-w-0 lg:sticky lg:top-[calc(var(--nav-height)+1.5rem)] lg:col-span-7">
                <ProjectShot project={project} title={copy.title} lead={index === 0} />
              </div>

              <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
                <ProjectTitle project={project} title={copy.title} />
                <p className="text-ink-2">{copy.description}</p>
                <Highlights items={copy.highlights} />
                <Architecture project={project} />
                <p className="text-sm text-muted">{project.technologies.join(", ")}</p>
                <ProjectLinks project={project} />
              </div>
            </article>
          );
        })}
      </div>

      <p className="container-content mt-16 font-medium lg:mt-20">
        <Link
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          {t.projects.viewAll}
        </Link>
      </p>
    </section>
  );
}
