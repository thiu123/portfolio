"use client";

import { useState } from "react";

const places = {
  "At work": ["Vue.js", "Nuxt.js", "TypeScript", "JavaScript", "Tailwind CSS", "Pinia", "REST APIs", "Git"],
  THBookStore: ["Vue.js", "Nuxt.js", "TypeScript", "Tailwind CSS", "Pinia", "REST APIs", "Git", "Node.js", "NestJS", "MongoDB"],
  "Realtime Chat": ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Git", "Node.js", "NestJS", "MySQL"],
} as const;
type Place = keyof typeof places;

const floors = [
  { name: "What I reach for first", size: "big", tools: ["TypeScript", "JavaScript", "React", "Vue.js", "Tailwind CSS"] },
  { name: "Also in regular use", size: "mid", tools: ["Next.js", "Nuxt.js", "Pinia", "REST APIs", "Git"] },
  { name: "Backend I know my way around", size: "low", tools: ["Node.js", "NestJS", "Express.js", "MongoDB", "MySQL", "SQL Server"] },
];

/** A building from the skyline: every window is a tool, and a project switches its lights on. */
export function Toolkit() {
  const [place, setPlace] = useState<Place>("At work");
  const lit: readonly string[] = places[place];

  return (
    <section className="toolkit" aria-labelledby="toolkit-title">
      <div className="wrap">
        <div className="ask">
          <h2 id="toolkit-title">Which lights are on</h2>
          <p>Every window is a tool I know. Choose a place to see what I used there.</p>
          <div role="group" aria-label="Where the tools were used">
            {(Object.keys(places) as Place[]).map((name) => (
              <button key={name} type="button" aria-pressed={place === name} onClick={() => setPlace(name)}>{name}</button>
            ))}
          </div>
        </div>
        <div className="facade">
          {floors.map((floor) => (
            <div key={floor.name} className={`floor ${floor.size}`}>
              <h3>{floor.name}</h3>
              <ul>
                {floor.tools.map((tool, i) => {
                  const on = lit.includes(tool);
                  return (
                    <li key={tool} data-lit={on} style={{ transitionDelay: `${i * 35}ms` }}>
                      {tool}
                      {on && <span className="sr-only"> (used here)</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
