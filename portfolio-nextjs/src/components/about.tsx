"use client";

import Image from "next/image";
import gsap from "gsap";
import { Headline, Words } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { useScrollMotion } from "@/hooks/use-scroll-motion";

const metrics = [
  { value: "2", key: "experience" },
  { value: "20+", key: "templates" },
  { value: "4K", key: "clients" },
] as const;

/** Holds the screen while its words light up in reading order. */
function Statement({ text }: { text: string }) {
  const ref = useScrollMotion<HTMLDivElement>((scene) => {
    gsap.from(scene.querySelectorAll("[data-word]"), {
      opacity: 0.16,
      ease: "none",
      stagger: 0.5,
      scrollTrigger: { trigger: scene, start: "top 45%", end: "bottom 95%", scrub: true },
    });
  }, text);

  return (
    <div ref={ref} className="motion-safe:h-[170svh]">
      <div className="top-(--nav-height) flex flex-col justify-center motion-safe:sticky motion-safe:h-[calc(100svh-var(--nav-height))]">
        <p className="container-content text-balance font-display text-[clamp(2.25rem,min(6.2vw,10.5svh),6rem)] font-medium leading-[1.08] tracking-(--tracking-display)">
          <Words text={text} />
        </p>
      </div>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <Statement text={t.about.paragraphLead} />
      <div className="container-content grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="picture reveal aspect-[4/3] lg:col-span-5 lg:aspect-[4/5]">
          <Image
            src="/avatar.jpg"
            alt={t.about.photoAlt}
            width={1274}
            height={1280}
            sizes="(min-width: 1304px) 498px, (min-width: 1024px) 40vw, 100vw"
            className="size-full object-cover object-[22%_72%]"
          />
        </div>

        <div className="lg:col-span-7 lg:pl-12">
          <Headline id="about-title" text={t.about.title} />
          <div className="mt-8 max-w-[60ch] space-y-4 text-ink-2">
            <p>{t.about.paragraphOne}</p>
            <p>{t.about.paragraphTwo}</p>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-x-4 border-t border-rule pt-6 sm:gap-x-8">
            {metrics.map((metric) => (
              <div key={metric.key} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm leading-snug text-muted">
                  {t.about.metrics[metric.key]}
                </dt>
                <dd className="font-display text-[clamp(1.875rem,2vw+1rem,2.75rem)] font-medium leading-tight tracking-(--tracking-display) tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
