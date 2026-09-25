"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp, staggerContainer, EASE } from "@/lib/motion-variants";
import { OWNER_NAME } from "@/lib/site";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pb-16 pt-24"
    >
      <div
        aria-hidden
        className="hero-light pointer-events-none absolute -top-40 right-[-10%] size-[900px]"
      />

      <div className="container-content relative">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="lg:col-span-7"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={fadeUp}
              className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <Image
                src="/avatar1.jpg"
                alt=""
                width={48}
                height={48}
                className="photo-muted size-12 rounded-media border border-border object-cover lg:hidden"
                priority
              />
              <span className="tag tag-green">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                {t.hero.availability}
              </span>
              <span className="text-sm text-fg-dim">{t.hero.location}</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
            >
              {OWNER_NAME}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-[42ch] text-lg leading-relaxed text-fg-dim md:text-xl"
            >
              <span className="font-medium text-fg">{t.hero.role}</span>{" "}
              {t.hero.description}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
              <Link href="#projects" className="btn btn-primary">
                {t.hero.viewWork}
                <ArrowDownIcon aria-hidden className="size-4" />
              </Link>
              <Link href="#contact" className="btn btn-secondary">
                {t.hero.getInTouch}
                <ArrowUpRightIcon aria-hidden className="size-4" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.figure
            className="hidden lg:col-span-5 lg:block"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          >
            <div className="card relative ml-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden">
              <Image
                src="/avatar1.jpg"
                alt={t.hero.portraitAlt}
                fill
                priority
                sizes="380px"
                className="photo-muted object-cover"
              />
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
