"use client";

import Image from "next/image";
import Link from "next/link";
import { DownloadCvLink, ViewCvButton } from "@/components/cv-buttons";
import { useLanguage } from "@/components/providers/language-provider";
import { Terminal } from "@/components/terminal";
import { OWNER_NAME } from "@/lib/site";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" aria-labelledby="hero-title">
      <div className="container-content grid gap-x-8 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="lg:col-start-1">
          <h1 id="hero-title" className="enter type-display">
            {OWNER_NAME}
          </h1>
          <p className="enter type-display max-w-[19ch] text-balance text-muted [--i:1]">
            {t.hero.role}
          </p>
        </div>

        <figure className="enter -order-1 flex items-center gap-4 lg:col-start-1">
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

        <div className="enter lg:col-start-1 [--i:2]">
          <p className="type-lead max-w-[52ch]">{t.hero.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="#projects" className="btn btn-primary">
              {t.hero.viewWork}
            </Link>
            <ViewCvButton />
            <DownloadCvLink />
          </div>
        </div>

        <Terminal className="enter self-center [--i:3] lg:col-start-2 lg:row-span-3 lg:row-start-1" />
      </div>
    </section>
  );
}
