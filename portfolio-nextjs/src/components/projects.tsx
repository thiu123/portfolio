"use client";

import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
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
      className={`picture tilt group stage:animate-none ${className}`}
    >
      <Image
        src={project.image}
        alt={title}
        width={2880}
        height={1800}
        priority={lead}
        sizes="(min-width: 1304px) 940px, (min-width: 1024px) 74vw, (min-width: 640px) 100vw, 200vw"
        data-drift
        className={`size-full object-cover object-top transition-[scale] duration-700 ease-out group-hover:scale-[1.03] stage:w-[112%] stage:max-w-none ${project.phoneCrop}`}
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
    <h3 className="text-[clamp(3rem,13vw,7rem)] leading-none tracking-[-0.05em] stage:text-[min(10.5cqw,19svh)]">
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
          data-step
          className="py-4 font-display text-[clamp(1.1875rem,1.7vw,1.75rem)] leading-snug tracking-(--tracking-title) stage:py-5"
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
              data-step
              className="arch-node stage:animate-none flex-1 rounded-(--radius-control) border px-3 py-2"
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

// Same conditions as the `stage` variant in globals.css
const STAGE =
  "(min-width: 64rem) and (min-height: 38rem) and (prefers-reduced-motion: no-preference)";

/** On a large screen the page holds still and scrolling runs the projects sideways. */
function setupStage(stage: HTMLElement) {
  const view = stage.querySelector<HTMLElement>("[data-view]")!;
  const track = stage.querySelector<HTMLElement>("[data-track]")!;
  const distance = () => track.scrollWidth - view.clientWidth;

  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: stage,
      start: () => `top ${parseFloat(getComputedStyle(view).top)}`,
      end: () => `+=${stage.offsetHeight - view.offsetHeight}`,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const trigger = slide.scrollTrigger as ScrollTrigger;

  gsap.from(stage.querySelector("[data-progress]"), {
    scaleX: 0,
    ease: "none",
    scrollTrigger: { trigger: stage, start: () => trigger.start, end: () => trigger.end, scrub: true },
  });

  // Pictures drift slower than their frames
  stage.querySelectorAll("[data-drift]").forEach((image) => {
    gsap.to(image, {
      xPercent: -10.5,
      ease: "none",
      scrollTrigger: {
        trigger: image.parentElement,
        containerAnimation: slide,
        start: "left right",
        end: "right left",
        scrub: true,
      },
    });
  });

  // Points first, then the request path: client, API, database
  stage.querySelectorAll("[data-detail]").forEach((detail) => {
    gsap.from(detail.querySelectorAll("[data-step]"), {
      opacity: 0.12,
      ease: "none",
      stagger: 0.5,
      scrollTrigger: {
        trigger: detail,
        containerAnimation: slide,
        start: "left 80%",
        end: "left 40%",
        scrub: true,
      },
    });
  });

  // The browser cannot scroll sideways to a focused link, so do it here
  const onFocus = (event: FocusEvent) => {
    const target = event.target as HTMLElement;
    if (!target.matches(":focus-visible")) return;
    const panel = target.closest<HTMLElement>("[data-panel]");
    if (!panel) return;
    const progress = Math.min(panel.offsetLeft / distance(), 1);
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: "instant",
    });
  };
  stage.addEventListener("focusin", onFocus);
  return () => stage.removeEventListener("focusin", onFocus);
}

export default function Projects() {
  const { t, language } = useLanguage();
  const stageRef = useScrollMotion<HTMLDivElement>(setupStage, language, STAGE);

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

      <div ref={stageRef} className="stage:h-[300vw]">
        <div
          data-view
          className="stage:@container stage:sticky stage:top-(--nav-height) stage:h-[calc(100svh-var(--nav-height))] stage:overflow-clip"
        >
          <div
            data-track
            className="space-y-24 stage:relative stage:flex stage:h-full stage:w-max stage:space-y-0"
          >
            {projects.map((project, index) => {
              const copy = t.projects.items[project.id];

              return (
                <article key={project.id} className="container-content stage:contents">
                  <div
                    data-panel
                    className="flex flex-col gap-6 stage:h-full stage:w-[100cqw] stage:shrink-0 stage:px-[max(var(--gutter),calc((100cqw-var(--container))/2+var(--gutter)))] stage:pb-10 stage:pt-6"
                  >
                    <ProjectTitle project={project} title={copy.title} />
                    <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 stage:min-h-0 stage:flex-1">
                      <ProjectShot
                        project={project}
                        title={copy.title}
                        lead={index === 0}
                        className="aspect-[4/5] sm:aspect-[16/10] lg:col-span-9 stage:aspect-auto stage:h-full stage:min-h-0"
                      />
                      <div className="space-y-4 lg:col-span-3 lg:self-end">
                        <p className="text-ink-2">{copy.description}</p>
                        <ProjectLinks project={project} />
                      </div>
                    </div>
                  </div>

                  <div
                    data-panel
                    data-detail
                    className="mt-10 flex flex-col gap-8 stage:mt-0 stage:h-full stage:w-[64cqw] stage:shrink-0 stage:justify-center stage:px-(--gutter)"
                  >
                    <Highlights items={copy.highlights} />
                    <Architecture project={project} />
                    <p className="text-sm text-muted">{project.technologies.join(", ")}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <span
            data-progress
            aria-hidden
            className="absolute inset-x-0 bottom-0 hidden h-0.5 origin-left bg-accent stage:block"
          />
        </div>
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
