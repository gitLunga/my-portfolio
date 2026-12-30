import React from "react";

/** The stages something passes through, with a light that walks along them. */
export default function Journey({ steps, label }) {
  return (
    <ol className="journey" aria-label={label} style={{ "--steps": steps.length }}>
      {steps.map(([name], i) => (
        <li key={name} style={{ "--step": i }}>
          <span className="journey-dot" aria-hidden="true">
            {i + 1}
          </span>
          {name}
        </li>
      ))}
    </ol>
  );
}
