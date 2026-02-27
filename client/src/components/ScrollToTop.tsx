import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * ScrollToTop — mounts once inside the Router and scrolls the window
 * to the very top whenever the pathname changes. This ensures every
 * page navigation starts at the top, regardless of scroll position
 * on the previous page.
 */
export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);

  return null;
}
