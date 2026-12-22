"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
} from "@phosphor-icons/react";
import { CvButtons } from "@/components/cv-buttons";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";
import {
  EMAIL,
  GITHUB_HANDLE,
  GITHUB_URL,
  LINKEDIN_HANDLE,
  LINKEDIN_URL,
  PHONE,
  PHONE_HREF,
  copyEmail,
} from "@/lib/site";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    const ok = await copyEmail({
      success: t.contact.copySuccess,
      failure: t.contact.copyFailed,
    });
    if (ok) setCopied(true);
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-content">
        <SectionHeading
          id="contact-title"
          title={t.contact.title}
          subtitle={
            <>
              <span className="font-medium text-fg">{t.contact.headline}</span>{" "}
              {t.contact.description}
            </>
          }
        />

        <motion.div
          className="card p-6 md:p-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-start gap-6"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="link-underline text-[clamp(1.25rem,3.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] [overflow-wrap:anywhere]"
            >
              {EMAIL}
            </a>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="btn btn-primary"
              >
                {copied ? (
                  <CheckIcon aria-hidden className="size-4" />
                ) : (
                  <CopyIcon aria-hidden className="size-4" />
                )}
                <span aria-live="polite">
                  {copied ? t.contact.copied : t.contact.copyEmail}
                </span>
              </button>
              <CvButtons />
            </div>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <dt className="text-sm text-fg-dim">{t.contact.phone}</dt>
              <dd className="mt-1.5 font-medium">
                <a href={PHONE_HREF} className="link-underline">
                  {PHONE}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-fg-dim">{t.contact.location}</dt>
              <dd className="mt-1.5 font-medium">{t.contact.locationValue}</dd>
            </div>
            <div>
              <dt className="text-sm text-fg-dim">{t.contact.github}</dt>
              <dd className="mt-1.5 font-medium">
                <Link
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1"
                >
                  {GITHUB_HANDLE}
                  <ArrowUpRightIcon aria-hidden className="size-3.5" />
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-fg-dim">{t.contact.linkedin}</dt>
              <dd className="mt-1.5 font-medium">
                <Link
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 break-all"
                >
                  {LINKEDIN_HANDLE.replace("linkedin.com/in/", "in/")}
                  <ArrowUpRightIcon aria-hidden className="size-3.5 shrink-0" />
                </Link>
              </dd>
            </div>
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}
