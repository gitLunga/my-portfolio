import React from "react";
import {
  SiDotnet,
  SiExpo,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiSupabase,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa6";
import { TbBrandCSharp } from "react-icons/tb";

const ROWS = [
  [
    ["TypeScript", SiTypescript],
    ["JavaScript", SiJavascript],
    ["React", SiReact],
    ["Next.js", SiNextdotjs],
    ["React Native", SiReact],
    ["Expo", SiExpo],
    ["Node.js", SiNodedotjs],
    ["Express", SiExpress],
    ["Tailwind CSS", SiTailwindcss],
    ["Vite", SiVite],
  ],
  [
    ["C#", TbBrandCSharp],
    [".NET", SiDotnet],
    ["Java", FaJava],
    ["Python", SiPython],
    ["PostgreSQL", SiPostgresql],
    ["MySQL", SiMysql],
    ["Prisma", SiPrisma],
    ["Supabase", SiSupabase],
    ["Git", SiGit],
    ["Swagger", SiSwagger],
    ["Postman", SiPostman],
    ["AWS", FaAws],
  ],
];

function Items({ items, copy = false }) {
  return (
    <ul aria-hidden={copy || undefined} className={copy ? "marquee-copy" : undefined}>
      {items.map(([name, Icon]) => (
        <li key={name}>
          <Icon aria-hidden="true" focusable="false" />
          {name}
        </li>
      ))}
    </ul>
  );
}

/** Two rows of tools drifting in opposite directions. */
export default function TechMarquee() {
  return (
    <section className="marquee" aria-label="Tools and technologies I use">
      {ROWS.map((items, row) => (
        <div key={row} className={row % 2 ? "marquee-row is-reverse" : "marquee-row"}>
          <div className="marquee-track">
            <Items items={items} />
            {/* The second copy makes the loop seamless. */}
            <Items items={items} copy />
          </div>
        </div>
      ))}
    </section>
  );
}
