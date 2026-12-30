import React, { useEffect, useRef } from "react";
import { motionAllowed } from "../site/motion";

/**
 * Slides its content up as it scrolls into view. Only content that starts below
 * the screen is ever hidden, so nothing flashes and nothing depends on scripts.
 */
export default function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window.IntersectionObserver !== "function" || !motionAllowed()) return undefined;
    if (element.getBoundingClientRect().top < window.innerHeight) return undefined;

    element.classList.add("reveal-pending");
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.remove("reveal-pending");
        watcher.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    watcher.observe(element);
    return () => {
      watcher.disconnect();
      element.classList.remove("reveal-pending");
    };
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} style={delay ? { "--reveal-delay": `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}
