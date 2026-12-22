"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { OWNER_NAME } from "@/lib/site";

/** Colophon on the same band as the contact section, so the page has one ending. */
export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="band">
      <div className="container-content flex flex-col gap-x-8 gap-y-5 pb-10 text-sm text-muted md:flex-row md:items-baseline md:justify-between">
        <p>
          © {new Date().getFullYear()} {OWNER_NAME}. {t.footer.builtWith}.
        </p>
        <Link href="#home" className="link self-start">
          {t.footer.backToTop}
        </Link>
      </div>
    </footer>
  );
}
