"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ScrollProgress } from "@/components/scroll-progress";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { EMAIL, OWNER_NAME } from "@/lib/site";
import { useLanguage } from "@/components/providers/language-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import type { Translation } from "@/lib/i18n/dictionaries";

// Same order as the sections on the page
const navItems = [
  { href: "#projects", key: "projects" },
  { href: "#experience", key: "experience" },
  { href: "#skills", key: "skills" },
  { href: "#about", key: "about" },
  { href: "#education", key: "education" },
  { href: "#contact", key: "contact" },
] as const satisfies readonly {
  href: string;
  key: keyof Translation["nav"];
}[];

const sectionIds = ["#home", ...navItems.map((item) => item.href)];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.querySelector(id))
      .filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topMost = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b
        );
        setActiveSection(`#${topMost.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // While the menu covers the page: no scrolling behind it, Escape closes it,
  // and growing past the breakpoint closes it too.
  useEffect(() => {
    if (!isOpen) return;

    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setIsOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    root.style.overflowY = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      root.style.overflowY = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-(--z-nav) border-b bg-paper transition-colors duration-200 ${
        scrolled || isOpen ? "border-rule" : "border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="container-content">
        <div className="flex h-(--nav-height) items-center justify-between gap-6">
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="whitespace-nowrap font-display text-[1.125rem] font-semibold tracking-(--tracking-title)"
          >
            {OWNER_NAME}
          </a>

          <div className="flex items-center gap-1 lg:gap-6">
            <ul className="hidden items-center lg:flex">
              {navItems.map((item) => {
                const active = activeSection === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={active ? "true" : undefined}
                      className={`relative block whitespace-nowrap px-3 py-2.5 text-sm transition-colors duration-200 hover:text-ink ${
                        active ? "text-accent" : "text-muted"
                      }`}
                    >
                      {t.nav[item.key]}
                      {active && (
                        <motion.span
                          aria-hidden
                          layoutId="nav-underline"
                          className="absolute inset-x-3 bottom-1 h-px"
                          style={{ background: "var(--color-accent)" }}
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="-mr-3 flex items-center">
              <LanguageToggle />
              <ThemeToggle />
              <button
                type="button"
                className="icon-btn lg:hidden"
                onClick={() => setIsOpen((value) => !value)}
                aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
              >
                {isOpen ? (
                  <XIcon aria-hidden className="size-6" />
                ) : (
                  <ListIcon aria-hidden className="size-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div
            id="mobile-menu"
            className="menu-panel absolute inset-x-0 top-full flex h-[calc(100dvh-var(--nav-height))] flex-col justify-between gap-10 overflow-y-auto bg-paper px-(--gutter) pb-10 pt-4 lg:hidden"
            data-lenis-prevent
          >
            <ul>
              {navItems.map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-3.5 font-display text-[1.75rem] font-medium leading-tight tracking-(--tracking-title) ${
                      activeSection === item.href ? "text-accent" : "text-ink"
                    }`}
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`mailto:${EMAIL}`} className="link self-start">
              {EMAIL}
            </a>
          </div>
        )}
      </nav>
      <ScrollProgress />
    </header>
  );
}
