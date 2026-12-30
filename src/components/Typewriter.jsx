import React, { useEffect, useState } from "react";
import { useMotion } from "../site/motion";

/**
 * Types one phrase after another. The first phrase is in the markup in full, and
 * screen readers get one steady sentence in place of the changing text.
 */
export default function Typewriter({ lead, phrases, summary }) {
  const moving = useMotion();
  const [{ index, length, deleting }, setState] = useState({ index: 0, length: phrases[0].length, deleting: true });

  useEffect(() => {
    if (!moving) return undefined;
    const phrase = phrases[index];
    const full = !deleting && length === phrase.length;
    const empty = deleting && length === 0;
    const wait = full ? 0 : deleting && length === phrase.length ? 2200 : deleting ? 32 : 62;

    const timer = setTimeout(() => {
      if (full) setState({ index, length, deleting: true });
      else if (empty) setState({ index: (index + 1) % phrases.length, length: 0, deleting: false });
      else setState({ index, length: length + (deleting ? -1 : 1), deleting });
    }, wait);
    return () => clearTimeout(timer);
  }, [moving, index, length, deleting, phrases]);

  const shown = moving ? phrases[index].slice(0, length) : phrases[0];

  return (
    <p className="typed">
      <span className="sr-only">{summary}</span>
      <span aria-hidden="true">
        {lead} <span className="typed-phrase">{shown}</span>
        <span className="typed-caret" />
      </span>
    </p>
  );
}
