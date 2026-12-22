"use client";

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
import { ScrollEffects } from "@/components/scroll-effects";
import { useLanguage } from "@/components/providers/language-provider";

// One icon weight for the whole page
const ICON_DEFAULTS = { weight: "regular" as const };

export default function Home() {
  const { t } = useLanguage();

  return (
    <IconContext.Provider value={ICON_DEFAULTS}>
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-(--z-skip) focus:inline-flex focus:px-6"
      >
        {t.nav.skip}
      </a>
      <Navigation />
      {/* The work comes straight after the introduction, then the person */}
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollEffects />
    </IconContext.Provider>
  );
}
