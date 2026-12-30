import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "../site/profile";
import ExternalLink from "./ExternalLink";

const USER = PROFILE.github.split("/").pop();
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;

function longestStreak(days) {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return longest;
}

/** A year of GitHub activity. Renders only the profile link if the data can't load. */
export default function Contributions() {
  const [days, setDays] = useState(null);
  const scroller = useRef(null);

  useEffect(() => {
    if (typeof fetch !== "function") return undefined;
    let cancelled = false;
    fetch(API)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => !cancelled && setDays(data.contributions))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Show the most recent weeks first on narrow screens.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [days]);

  const total = days?.reduce((sum, d) => sum + d.count, 0);

  return (
    <div>
      {days?.length > 0 && (
        <>
          <p>
            {total.toLocaleString("en-ZA")} contributions in the past year, with a longest streak of {longestStreak(days)} days.
          </p>
          <div className="contrib" ref={scroller} tabIndex={0} role="img" aria-label={`GitHub contribution calendar, ${total} contributions in the past year`}>
            <div className="contrib-grid">
              {days.map((d, i) => (
                <span
                  key={d.date}
                  data-level={d.level}
                  title={`${d.count} on ${d.date}`}
                  style={i === 0 ? { gridRowStart: new Date(`${d.date}T00:00:00`).getDay() + 1 } : undefined}
                />
              ))}
            </div>
          </div>
        </>
      )}
      <ExternalLink href={PROFILE.github}>See my code on GitHub</ExternalLink>
    </div>
  );
}
