// One switch for everything that moves on its own. The inline script in
// index.html sets <html data-motion> before first paint; CSS and components
// both follow it.
import { useEffect, useState } from "react";

const KEY = "portfolio-motion";
const EVENT = "motionchange";
const REDUCED = "(prefers-reduced-motion: reduce)";

const reduced = () => Boolean(window.matchMedia?.(REDUCED).matches);

export const motionAllowed = () => document.documentElement.dataset.motion !== "off" && !reduced();

export function setMotion(on) {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private browsing can refuse storage; the choice still applies to this page.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** False on the server and on the first client render, so the markup matches. */
export function useMotion() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () => setOn(motionAllowed());
    read();
    window.addEventListener(EVENT, read);
    const media = window.matchMedia?.(REDUCED);
    media?.addEventListener?.("change", read);
    return () => {
      window.removeEventListener(EVENT, read);
      media?.removeEventListener?.("change", read);
    };
  }, []);
  return on;
}
