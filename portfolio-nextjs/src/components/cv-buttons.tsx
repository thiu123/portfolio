"use client";

import { DownloadSimpleIcon, FileTextIcon } from "@phosphor-icons/react";
import { useLanguage } from "@/components/providers/language-provider";
import { CV_URL } from "@/lib/site";

/** Opens the CV in the browser's PDF viewer, or saves it to disk. */
export function CvButtons() {
  const { t } = useLanguage();

  return (
    <>
      <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
        <FileTextIcon aria-hidden className="size-4" />
        {t.cv.view}
      </a>
      <a href={CV_URL} download className="btn btn-secondary">
        <DownloadSimpleIcon aria-hidden className="size-4" />
        {t.cv.download}
      </a>
    </>
  );
}
