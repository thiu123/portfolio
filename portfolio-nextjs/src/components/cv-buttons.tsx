"use client";

import { DownloadSimpleIcon, FileTextIcon } from "@phosphor-icons/react";
import { useLanguage } from "@/components/providers/language-provider";
import { CV_URL } from "@/lib/site";

/** Opens the CV in the browser's PDF viewer. */
export function ViewCvButton() {
  const { t } = useLanguage();

  return (
    <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
      <FileTextIcon aria-hidden className="size-[18px]" />
      {t.cv.view}
    </a>
  );
}

/** Saves the CV to disk. */
export function DownloadCvButton() {
  const { t } = useLanguage();

  return (
    <a href={CV_URL} download className="btn btn-quiet">
      <DownloadSimpleIcon aria-hidden className="size-[18px]" />
      {t.cv.download}
    </a>
  );
}

/** The same download as a quieter text link, for the hero. */
export function DownloadCvLink() {
  const { t } = useLanguage();

  return (
    <a href={CV_URL} download className="link py-2.5 font-medium sm:px-3">
      {t.cv.download}
    </a>
  );
}
