import React from "react";
import { Link } from "react-router-dom";
import { MILESTONES } from "../data/record";

export default function Milestones() {
  return (
    <ol className="timeline">
      {MILESTONES.map((m) => (
        <li key={m.text}>
          <span className="timeline-year">{m.year}</span>
          {m.to ? <Link to={m.to}>{m.text}</Link> : <span>{m.text}</span>}
        </li>
      ))}
    </ol>
  );
}
