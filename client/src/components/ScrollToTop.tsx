import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * ScrollToTop — mounts once inside the Router and scrolls the window
 * to the very top whenever the pathname changes. This ensures every
 * page navigation starts at the top, regardless of scroll position
 * on the previous page.
 *
 * Routes that intentionally deep-link to a section (e.g. /roi-calculator)
 * are excluded so the section-scroll logic can run uninterrupted.
 */

const DEEP_LINK_SUFFIXES = ["/roi-calculator"];

export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    if (DEEP_LINK_SUFFIXES.some((suffix) => location.endsWith(suffix))) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);

  return null;
}
