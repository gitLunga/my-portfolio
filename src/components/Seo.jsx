import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getMeta, canonicalFor, imageFor } from "../site/routes";

function set(selector, attribute, value) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

/** Keeps the document head in step with client-side navigation. */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    set('meta[name="description"]', "content", meta.description);
    set('link[rel="canonical"]', "href", canonicalFor(meta));
    set('meta[property="og:title"]', "content", meta.title);
    set('meta[property="og:description"]', "content", meta.description);
    set('meta[property="og:url"]', "content", canonicalFor(meta));
    set('meta[property="og:image"]', "content", imageFor(meta));
  }, [pathname]);

  return null;
}
