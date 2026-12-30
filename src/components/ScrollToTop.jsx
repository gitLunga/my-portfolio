import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * On every client-side navigation after the first, scrolls to the top and
 * moves focus to <main> so screen readers announce the new page.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
