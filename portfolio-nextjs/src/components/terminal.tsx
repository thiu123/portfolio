"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";
import { primary } from "@/components/skills";
import { EMAIL, GITHUB_HANDLE, OWNER_NAME } from "@/lib/site";

const commands = ["whoami", "skills", "projects", "contact"] as const;

/** Buttons rather than a free text prompt: works on phones and needs no guessing. */
export function Terminal({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const [command, setCommand] = useState<(typeof commands)[number]>("whoami");

  const output: Record<typeof command, readonly string[]> = {
    whoami: [OWNER_NAME, t.hero.role, t.hero.location],
    skills: primary,
    projects: Object.values(t.projects.items).map((project) => project.title),
    contact: [EMAIL, GITHUB_HANDLE],
  };

  return (
    <div
      role="group"
      aria-label={t.hero.terminal}
      className={`band overflow-hidden rounded-(--radius-media) border border-rule font-mono text-sm ${className}`}
    >
      {/* Fixed height, so switching commands never moves the page */}
      <div aria-live="polite" className="h-44 overflow-y-auto p-4">
        <p className="text-accent">$ {command}</p>
        <ul key={command} className="mt-2 text-ink-2">
          {output[command].map((line, index) => (
            <li
              key={line}
              className="enter break-words"
              style={{ "--i": index } as React.CSSProperties}
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap border-t border-rule p-2">
        {commands.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setCommand(name)}
            aria-pressed={command === name}
            className={`min-h-11 rounded-(--radius-control) px-2 hover:text-accent ${
              command === name ? "text-accent" : "text-muted"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
