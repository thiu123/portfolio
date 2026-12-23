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
    technologies: ["Nuxt 3", "TypeScript", "Pinia", "Tailwind CSS", "NestJS", "MongoDB", "Redis", "Socket.IO", "Gemini API"],
    architecture: ["Nuxt 3", "NestJS", "MongoDB · Redis"],
    githubUrl: "https://github.com/thiu123/project_final",
  },
  {
    id: "realtime-chat",
    image: "/realtime_chat_app.jpg",
    phoneCrop: "max-sm:object-[52%_0%]",
    technologies: ["Next.js", "TypeScript", "Zustand", "NestJS", "Socket.IO", "WebRTC", "MySQL", "TypeORM", "Docker"],
    architecture: ["Next.js", "NestJS · Socket.IO", "MySQL"],
    githubUrl: "https://github.com/thiu123/realtime-chat",
  },
];

function ProjectShot({
  project,
  title,
  lead,
  className,
}: {
  project: Project;
  title: string;
  lead: boolean;
  className: string;
}) {
  return (
    // Same destination as the title link, so it stays out of the tab order
    <Link
      href={project.liveUrl ?? project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden
      className={`picture ${className}`}
    >
      <Image
        src={project.image}
        alt={title}
        width={2880}
        height={1800}
        priority={lead}
        sizes={
          lead
            ? "(min-width: 1304px) 1240px, (min-width: 640px) 100vw, 200vw"
            : "(min-width: 1304px) 816px, (min-width: 1024px) 66vw, (min-width: 640px) 100vw, 200vw"
        }
        className={`size-full object-cover object-top ${project.phoneCrop}`}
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
    <h3 className="type-title">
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
        <li key={item} className="py-3 leading-normal">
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
        className="flex flex-col gap-2 font-mono text-sm @lg:flex-row @lg:items-center"
      >
        {project.architecture.map((name, index) => (
          <li key={name} className="contents">
            {index > 0 && (
              <span aria-hidden className="self-center text-muted @max-lg:rotate-90">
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
      className="pt-16 lg:pt-14"
    >
      <div className="container-content">
        <SectionHeading
          id="projects-title"
          title={t.projects.title}
          subtitle={t.projects.subtitle}
          className="mb-8 lg:mb-6"
        />

        <div className="space-y-20 lg:space-y-32">
          {projects.map((project, index) => {
            const copy = t.projects.items[project.id];
            const technologies = project.technologies.join(", ");

            // The lead project runs the full width with its details beneath;
            // the rest set the details beside a narrower picture.
            if (index === 0) {
              return (
                <article key={project.id}>
                  <ProjectShot
                    project={project}
                    title={copy.title}
                    lead
                    className="aspect-[4/5] sm:aspect-[16/9]"
                  />
                  <div className="reveal mt-8 grid gap-x-8 gap-y-6 lg:mt-10 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-6 lg:pr-8">
                      <ProjectTitle project={project} title={copy.title} />
                      <p className="max-w-[52ch] text-ink-2">{copy.description}</p>
                      <p className="max-w-[52ch] text-sm text-muted">{technologies}</p>
                      <ProjectLinks project={project} />
                    </div>
                    <div className="lg:col-span-6">
                      <Highlights items={copy.highlights} />
                    </div>
                  </div>
                  <div className="mt-8">
                    <Architecture project={project} />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                className="grid items-center gap-x-8 gap-y-8 lg:grid-cols-12"
              >
                <ProjectShot
                  project={project}
                  title={copy.title}
                  lead={false}
                  className="reveal aspect-[4/5] sm:aspect-[16/10] lg:order-2 lg:col-span-8"
                />
                <div className="reveal space-y-4 lg:col-span-4 lg:pr-4">
                  <ProjectTitle project={project} title={copy.title} />
                  <p className="text-ink-2">{copy.description}</p>
                  <Highlights items={copy.highlights} />
                  <Architecture project={project} />
                  <p className="text-sm text-muted">{technologies}</p>
                  <ProjectLinks project={project} />
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-16 font-medium lg:mt-20">
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            {t.projects.viewAll}
          </Link>
        </p>
      </div>
    </section>
  );
}
