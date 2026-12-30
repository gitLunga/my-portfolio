import React from "react";

export default function Tags({ items, label = "Built with" }) {
  if (!items?.length) return null;
  return (
    <ul className="tags" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
