"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { fadeUp, staggerContainer, STAGGER } from "@/lib/motion-variants";
import { useLanguage } from "@/components/providers/language-provider";

const EMAIL = "buitrunghieu.dev@gmail.com";
const PHONE = "+84 971 450 800";

export default function Contact() {
  const { t } = useLanguage();

  const contactInfo = [
    { label: t.contact.email, value: EMAIL, href: `mailto:${EMAIL}` },
    { label: t.contact.phone, value: PHONE, href: "tel:+84971450800" },
    { label: t.contact.location, value: t.contact.locationValue, href: null },
  ];

  return (
    <section id="contact" className="section-padding border-b-technical">
      <div className="container-content">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-12 md:grid-cols-2"
        >
          <div>
            <motion.h2
              key={t.contact.headline}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: STAGGER / 4 } },
              }}
              className="text-section-heading mb-4 flex flex-wrap"
              aria-label={t.contact.headline}
            >
              {Array.from(t.contact.headline).map((char, index) => (
                <motion.span
                  key={index}
                  aria-hidden
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                  }}
                >
                  {char === " " ? " " : char}
                </motion.span>
              ))}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-secondary text-body-large max-w-[42ch]"
            >
              {t.contact.description}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 border-technical px-6 py-3 text-sm font-semibold no-underline transition-colors"
                style={{
                  backgroundColor: "var(--color-accent)",
                  borderColor: "var(--color-accent)",
                  color: "var(--color-accent-contrast)",
                }}
              >
                {t.contact.getInTouch}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="https://github.com/thiu123"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-technical px-6 py-3 text-sm font-semibold no-underline transition-colors hover:border-[var(--color-accent)] hover:text-accent"
              >
                {t.contact.viewGithub}
              </Link>
            </motion.div>
          </div>

          {/* Contact block — terminal style, one bordered panel, no repeated cards */}
          <motion.div
            variants={fadeUp}
            className="border-technical bg-raised p-6"
          >
            <p className="text-mono-label mb-4">{t.contact.infoTitle}</p>
            <div className="flex flex-col gap-4">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex flex-col gap-1 border-b-technical pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="text-mono text-xs text-muted uppercase">
                    {info.label}
                  </span>
                  {info.href ? (
                    <Link
                      href={info.href}
                      className="text-mono text-sm no-underline transition-colors hover:text-accent"
                    >
                      {info.value}
                    </Link>
                  ) : (
                    <span className="text-mono text-sm">{info.value}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
