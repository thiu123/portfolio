"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { Headline } from "@/components/section-heading";
import { DownloadCvButton, ViewCvButton } from "@/components/cv-buttons";
import { useLanguage } from "@/components/providers/language-provider";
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="band band-open relative mt-(--section-gap)"
    >
      <div className="container-content relative pb-20 pt-20 lg:pb-28 lg:pt-32">
        <Headline
          id="contact-title"
          text={t.contact.headline}
          className="text-[clamp(3.5rem,15vw,13.5rem)] leading-[0.95] tracking-[-0.05em]"
        />
        <p className="type-lead mt-12 max-w-[48ch]">{t.contact.description}</p>

        <p className="mt-12 font-display text-[clamp(1.25rem,3.4vw,2.5rem)] font-medium leading-tight tracking-(--tracking-title) lg:mt-16">
          <a href={`mailto:${EMAIL}`} className="link [overflow-wrap:anywhere]">
            {EMAIL}
          </a>
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={handleCopy} className="btn btn-primary">
            {copied ? (
              <CheckIcon aria-hidden className="size-[18px]" />
            ) : (
              <CopyIcon aria-hidden className="size-[18px]" />
            )}
            <span aria-live="polite">
              {copied ? t.contact.copied : t.contact.copyEmail}
            </span>
          </button>
          <ViewCvButton />
          <DownloadCvButton />
        </div>

        <dl className="mt-16 grid gap-x-8 gap-y-6 border-t border-rule pt-8 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          <div>
            <dt className="text-sm text-muted">{t.contact.phone}</dt>
            <dd className="mt-1">
              <a href={PHONE_HREF} className="link">
                {PHONE}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t.contact.location}</dt>
            <dd className="mt-1">{t.contact.locationValue}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t.contact.github}</dt>
            <dd className="mt-1">
              <Link
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {GITHUB_HANDLE}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t.contact.linkedin}</dt>
            <dd className="mt-1">
              <Link
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link break-all"
              >
                {LINKEDIN_HANDLE.replace("linkedin.com/in/", "in/")}
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
