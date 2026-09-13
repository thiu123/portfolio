"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";
import { CountUp } from "@/components/count-up";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";

const metrics = [
  { value: "2+", key: "projects" },
  { value: "1", key: "experience" },
  { value: "100%", key: "focus" },
] as const;

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding border-b-technical">
      <div className="container-content">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading
            index={t.about.index}
            label={t.about.label}
            title={t.about.title}
            subtitle={t.about.subtitle}
            size="xl"
          />

          <motion.div variants={fadeUp} className="max-w-[62ch] mb-16">
            <p className="text-body-large mb-4">{t.about.paragraphLead}</p>
            <p className="text-secondary mb-3">{t.about.paragraphOne}</p>
            <p className="text-secondary">{t.about.paragraphTwo}</p>
          </motion.div>

          {/* Metric strip — no cards, vertical hairline dividers only */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-1 sm:grid-cols-3"
          >
            {metrics.map((metric, index) => (
              <div
                key={metric.key}
                className={`py-2 sm:py-0 sm:pl-8 ${
                  index > 0 ? "sm:border-l-technical" : ""
                }`}
              >
                <div className="text-display-hero" style={{ fontSize: "3rem" }}>
                  <CountUp value={metric.value} />
                </div>
                <p className="text-mono-label mt-2">
                  {t.about.metrics[metric.key]}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
