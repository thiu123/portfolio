"use client";

import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import { IconContext } from "@phosphor-icons/react";
import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Education from "@/components/education";
import Contact from "@/components/cta";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import { useLanguage } from "@/components/providers/language-provider";

// One icon weight for the whole page
const ICON_DEFAULTS = { weight: "regular" as const };

export default function Home() {
  const { t } = useLanguage();

  return (
    // reducedMotion="user" turns transform animations into instant changes
    // for visitors who ask the OS for less motion.
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <IconContext.Provider value={ICON_DEFAULTS}>
          <a
            href="#main"
            className="sr-only z-50 rounded-button bg-cta px-4 py-2 font-medium text-cta-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {t.nav.skip}
          </a>
          <Navigation />
          <main id="main">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Experience />
            <Education />
            <Contact />
          </main>
          <Footer />
        </IconContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
