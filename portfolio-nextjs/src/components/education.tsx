"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import type { Translation } from "@/lib/i18n/dictionaries";

const SCHOOL = "University of Greenwich (Vietnam)";

// Newest and most relevant first. Title, issuer and date come from the dictionary.
const certifications: readonly {
  id: keyof Translation["education"]["certifications"];
  credentialUrl?: string;
}[] = [
  {
    id: "fullstack",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-8a754403-a353-4290-9a3e-ec6c1cdfbfb7/",
  },
  {
    id: "responsive",
    credentialUrl:
      "https://www.freecodecamp.org/certification/fcc-84c38982-ed2b-41e7-997f-c5469638419d/responsive-web-design",
  },
  { id: "english" },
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

        <div className="reveal grid gap-x-8 gap-y-4 border-t border-rule pt-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h3 className="type-title">{SCHOOL}</h3>
            <p className="mt-1 text-ink-2">{t.education.degree.field}</p>
            <p className="tabular-nums text-muted">{t.education.degree.period}</p>
          </div>
          <p className="max-w-[56ch] text-ink-2 lg:col-span-6">
            {t.education.degree.project}
          </p>
        </div>

        <h3 className="type-title mt-16">{t.education.certificationsTitle}</h3>
        <ul className="mt-6 border-b border-rule">
          {certifications.map(({ id, credentialUrl }) => {
            const copy = t.education.certifications[id];

            return (
              <li
                key={id}
                className="grid gap-x-8 gap-y-1 border-t border-rule py-5 lg:grid-cols-12 lg:items-baseline"
              >
                <p className="font-medium lg:col-span-6">{copy.title}</p>
                <p className="text-muted lg:col-span-3">{copy.issuer}</p>
                <p className="tabular-nums text-muted lg:col-span-1 lg:whitespace-nowrap">
                  {copy.date}
                </p>
                {credentialUrl && (
                  <p className="max-lg:mt-1 lg:col-span-2 lg:text-right">
                    <Link
                      href={credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.education.viewCredential}: ${copy.title}`}
                      className="link whitespace-nowrap font-medium"
                    >
                      {t.education.viewCredential}
                    </Link>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
