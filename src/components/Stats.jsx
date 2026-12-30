import React, { useEffect, useRef, useState } from "react";
import { motionAllowed } from "../site/motion";

/** Counts up to a number the first time it scrolls into view. */
function CountUp({ to }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window.IntersectionObserver !== "function" || !motionAllowed()) return undefined;
    let frame = 0;
    let started = 0;
    const step = (now) => {
      started = started || now;
      const progress = Math.min(1, (now - started) / 1100);
      setValue(Math.round(to * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      frame = requestAnimationFrame(step);
    });
    watcher.observe(element);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  // Screen readers get the final figure, never a number mid-count.
  return (
    <span ref={ref}>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true">{value}</span>
    </span>
  );
}

export default function Stats({ items }) {
  return (
    <ul className="stats wrap">
      {items.map((item) => (
        <li key={item.label}>
          <p className="stat-value">
            <CountUp to={item.value} />
            {item.suffix}
          </p>
          <p className="stat-label">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}
