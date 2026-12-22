"use client";

import Image from "next/image";
import Link from "next/link";
import { DownloadCvLink, ViewCvButton } from "@/components/cv-buttons";
import { useLanguage } from "@/components/providers/language-provider";
import { OWNER_NAME } from "@/lib/site";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" aria-labelledby="hero-title">
      <div className="container-content grid gap-x-8 gap-y-8 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:pt-8">
        <div className="md:col-start-1 md:row-start-1">
          <h1 id="hero-title" className="enter type-display">
            {OWNER_NAME}
          </h1>
          <p className="enter type-display max-w-[19ch] text-balance text-muted [--i:1]">
            {t.hero.role}
          </p>
        </div>

        <figure className="enter flex items-center gap-4 max-md:-order-1 md:col-start-2 md:row-span-2 md:row-start-1 md:w-[200px] md:flex-col md:items-start md:pt-3 lg:w-[232px]">
          <span className="picture aspect-square w-[72px] shrink-0 md:w-full">
            <Image
              src="/avatar1.jpg"
              alt={t.about.portraitAlt}
              width={400}
              height={400}
              priority
              sizes="(min-width: 1024px) 232px, (min-width: 768px) 200px, 72px"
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

        <div className="enter md:col-start-1 [--i:2]">
          <p className="type-lead max-w-[52ch]">{t.hero.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="#projects" className="btn btn-primary">
              {t.hero.viewWork}
            </Link>
            <ViewCvButton />
            <DownloadCvLink />
          </div>
        </div>
      </div>
    </section>
  );
}
