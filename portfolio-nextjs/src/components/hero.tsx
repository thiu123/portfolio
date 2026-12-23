"use client";

import Image from "next/image";
import Link from "next/link";
import { DownloadCvLink, ViewCvButton } from "@/components/cv-buttons";
import { useLanguage } from "@/components/providers/language-provider";
import { Terminal } from "@/components/terminal";
import { useFlyingName } from "@/hooks/use-flying-name";
import { OWNER_NAME } from "@/lib/site";

export default function Hero() {
  const { t } = useLanguage();
  const nameRef = useFlyingName();

  return (
    <section id="home" aria-labelledby="hero-title" className="relative">
      {/* One screen: the name is the picture, everything else sits under it */}
      <div className="container-content relative flex min-h-[calc(100svh-var(--nav-height))] flex-col justify-center gap-8 py-10">
        <figure className="enter flex items-center gap-4">
          <span className="picture aspect-square w-[72px] shrink-0">
            <Image
              src="/avatar1.jpg"
              alt={t.about.portraitAlt}
              width={400}
              height={400}
              priority
              sizes="72px"
              className="size-full object-cover"
            />
          </span>
          <figcaption className="text-sm leading-normal">
            <span className="block text-muted">{t.hero.location}</span>
            <Link href="#contact" className="link font-medium text-accent">
              {t.hero.availability}
            </Link>
          </figcaption>
        </figure>

        {/* On the first visit the name is also the loading bar: see Intro in globals.css */}
        <div className="relative w-fit max-w-full">
          <h1
            ref={nameRef}
            id="hero-title"
            data-name={OWNER_NAME}
            className="hero-name w-fit max-w-full text-balance text-[clamp(3.5rem,min(12.5vw,22svh),10.5rem)] leading-[0.95] tracking-(--tracking-display)"
          >
            {OWNER_NAME}
          </h1>
          <p aria-hidden="true" className="intro-status font-mono text-sm text-muted">
            $ npm run portfolio
          </p>
        </div>

        <div className="grid items-end gap-x-8 gap-y-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="enter [--i:2]">
            <p className="type-section max-w-[20ch] text-balance font-display text-muted">
              {t.hero.role}
            </p>
            <p className="type-lead mt-4 max-w-[52ch]">{t.hero.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="#projects" className="btn btn-primary">
                {t.hero.viewWork}
              </Link>
              <ViewCvButton />
              <DownloadCvLink />
            </div>
          </div>

          <Terminal className="enter [--i:3]" />
        </div>
      </div>
    </section>
  );
}
