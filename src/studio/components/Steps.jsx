import React from "react";

export const STEPS = [
  {
    when: "Day 1",
    title: "Brief",
    what: "A WhatsApp chat or call about what the site has to do.",
    bring: "Sites you like and a budget range",
  },
  {
    when: "Days 2 to 3",
    title: "Design",
    what: "A layout preview built around your content and colours, before development starts.",
    bring: "Logo, photos and text",
  },
  {
    when: "Days 3 to 7",
    title: "Build",
    what: "The site is built section by section, with progress updates along the way.",
    bring: "Quick feedback",
  },
  {
    when: "Days 7 to 8",
    title: "Launch",
    what: "A final review and last changes, then it goes live on your domain.",
    bring: "Your domain, or a name to register",
  },
  {
    when: "After launch",
    title: "Support",
    what: "Optional monthly maintenance: backups, security checks and small edits.",
    bring: "A message when something needs changing",
  },
];

export default function Steps() {
  return (
    <ol className="steps">
      {STEPS.map((s) => (
        <li key={s.title}>
          <p className="step-when">{s.when}</p>
          <h3>{s.title}</h3>
          <p>{s.what}</p>
          <p className="step-bring">
            <span>From you:</span> {s.bring}
          </p>
        </li>
      ))}
    </ol>
  );
}
