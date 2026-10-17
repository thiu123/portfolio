"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { Marquee } from "@/components/marquee";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp, staggerContainer, EASE } from "@/lib/motion-variants";
import { OWNER_NAME } from "@/lib/site";
import { TECH_ICONS } from "@/lib/tech-icons";

// The core stack, looping in a band along the bottom of the first screen
const STACK = [
  "React",
  "Next.js",
  "Vue.js",
  "Nuxt.js",
  "TypeScript",
  "Tailwind CSS",
  "NestJS",
] as const;

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="flex min-h-[100dvh] flex-col pt-16">
      <div className="container-content flex flex-1 flex-col justify-center py-14 md:py-20">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
          >
            <span className="tag tag-green">
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              {t.hero.availability}
            </span>
            <span className="text-sm text-fg-dim">{t.hero.location}</span>
          </motion.div>

          {/* Semi-expanded width on the variable font turns the name into a wordmark */}
          <motion.h1
            variants={fadeUp}
            className="mt-10 text-[clamp(3.25rem,8.4vw,7rem)] font-semibold leading-[0.95] tracking-[-0.045em] font-stretch-semi-expanded md:mt-12"
          >
            {OWNER_NAME}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 md:items-end"
          >
            <p className="max-w-[44ch] text-lg leading-relaxed text-fg-dim md:col-span-7 md:text-xl">
              <span className="font-medium text-fg">{t.hero.role}</span>{" "}
              {t.hero.description}
            </p>
            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <Link href="#projects" className="btn btn-primary">
                {t.hero.viewWork}
                <ArrowDownIcon aria-hidden className="size-4" />
              </Link>
              <Link href="#contact" className="btn btn-secondary">
                {t.hero.getInTouch}
                <ArrowUpRightIcon aria-hidden className="size-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="border-y border-border py-4 md:py-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.5 }}
      >
        <Marquee className="text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.25] tracking-[-0.035em]">
          {STACK.map((tech) => (
            <li key={tech} className="flex items-center gap-[0.28em] pr-[1.1em]">
              <span className="flex text-[0.6em] text-fg-faint">{TECH_ICONS[tech]}</span>
              {tech}
            </li>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
