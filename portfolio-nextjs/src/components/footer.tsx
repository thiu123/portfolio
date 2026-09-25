"use client";

import Link from "next/link";
import {
  ArrowUpIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/providers/language-provider";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, OWNER_NAME } from "@/lib/site";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border">
      <div className="container-content flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm">
          <p className="font-medium">
            {"©"} {new Date().getFullYear()} {OWNER_NAME}
          </p>
          <p className="mt-1 text-fg-dim">{t.footer.builtWith}</p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="icon-btn"
          >
            <GithubLogoIcon aria-hidden className="size-4" />
          </Link>
          <Link
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="icon-btn"
          >
            <LinkedinLogoIcon aria-hidden className="size-4" />
          </Link>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="icon-btn">
            <EnvelopeSimpleIcon aria-hidden className="size-4" />
          </a>
          <Link
            href="#home"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-button border border-border bg-surface px-3 text-sm text-fg-dim transition-colors hover:bg-bg-subtle hover:text-fg"
          >
            {t.footer.backToTop}
            <ArrowUpIcon aria-hidden className="size-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
