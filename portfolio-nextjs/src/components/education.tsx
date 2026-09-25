"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRightIcon,
  CertificateIcon,
  GraduationCapIcon,
  TranslateIcon,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";
import type { Translation } from "@/lib/i18n/dictionaries";

const SCHOOL = "University of Greenwich (Vietnam)";

// Newest and most relevant first. Title and meta line come from the dictionary.
const certifications: readonly {
  id: keyof Translation["education"]["certifications"];
  icon: Icon;
  credentialUrl?: string;
}[] = [
  {
    id: "fullstack",
    icon: CertificateIcon,
    credentialUrl:
      "https://www.udemy.com/certificate/UC-8a754403-a353-4290-9a3e-ec6c1cdfbfb7/",
  },
  {
    id: "responsive",
    icon: CertificateIcon,
    credentialUrl:
      "https://www.freecodecamp.org/certification/fcc-84c38982-ed2b-41e7-997f-c5469638419d/responsive-web-design",
  },
  { id: "english", icon: TranslateIcon },
];

export default function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-content">
        <SectionHeading
          id="education-title"
          title={t.education.title}
          subtitle={t.education.subtitle}
        />

        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.article
            variants={fadeUp}
            className="card flex flex-col p-6 md:col-span-7 md:p-8"
          >
            <span
              aria-hidden
              className="flex size-10 items-center justify-center rounded-media border border-border bg-bg-subtle text-fg-dim"
            >
              <GraduationCapIcon className="size-5" />
            </span>
            <p className="mt-6 text-sm text-fg-dim">
              {t.education.degree.period}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-[-0.015em] md:text-2xl">
              {SCHOOL}
            </h3>
            <p className="mb-8 mt-1 text-fg-dim md:text-lg">{t.education.degree.field}</p>
            <p className="mt-auto border-t border-border pt-6 leading-relaxed text-fg-dim">
              {t.education.degree.project}
            </p>
          </motion.article>

          <motion.div
            variants={fadeUp}
            className="card p-6 md:col-span-5 md:p-8"
          >
            <h3 className="text-lg font-semibold tracking-[-0.01em]">
              {t.education.certificationsTitle}
            </h3>

            <ul className="mt-6 divide-y divide-border">
              {certifications.map(({ id, icon: CertIcon, credentialUrl }) => {
                const copy = t.education.certifications[id];

                return (
                  <li
                    key={id}
                    className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className="flex size-9 shrink-0 items-center justify-center rounded-media border border-border bg-bg-subtle text-fg-dim"
                    >
                      <CertIcon className="size-4" />
                    </span>
                    <div>
                      <p className="font-medium leading-snug">{copy.title}</p>
                      <p className="mt-1 text-sm text-fg-dim">{copy.meta}</p>
                      {credentialUrl && (
                        <Link
                          href={credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline mt-2 inline-flex items-center gap-1 text-sm font-medium"
                        >
                          {t.education.viewCredential}
                          <ArrowUpRightIcon aria-hidden className="size-3.5" />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
