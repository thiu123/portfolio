"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";

const metrics = [
  { value: "2", key: "experience" },
  { value: "20+", key: "templates" },
  { value: "4K", key: "clients" },
] as const;

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-content">
        <SectionHeading
          id="about-title"
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="card relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:col-span-5 lg:aspect-[4/5]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Image
              src="/avatar.jpg"
              alt={t.about.photoAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="photo-muted object-cover object-[30%_70%]"
            />
          </motion.div>

          <motion.div
            className="flex flex-col lg:col-span-7"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.p
              variants={fadeUp}
              className="text-xl font-medium leading-[1.45] tracking-[-0.01em] md:text-2xl"
            >
              {t.about.paragraphLead}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-6 max-w-[62ch] space-y-4 text-base leading-relaxed text-fg-dim md:text-[1.0625rem]"
            >
              <p>{t.about.paragraphOne}</p>
              <p>{t.about.paragraphTwo}</p>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              className="mt-12 grid grid-cols-3 border-t border-border pt-8 lg:mt-auto"
            >
              {metrics.map((metric, index) => (
                <div
                  key={metric.key}
                  // justify-end on a reversed column pins the numbers to the
                  // top so they align even when a label wraps to two lines
                  className={`flex flex-col-reverse justify-end gap-2 ${
                    index > 0 ? "border-l border-border pl-5 md:pl-8" : ""
                  }`}
                >
                  <dt className="text-sm leading-snug text-fg-dim">
                    {t.about.metrics[metric.key]}
                  </dt>
                  <dd className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
