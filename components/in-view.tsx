"use client";

import { useEffect } from "react";

// Marks [data-reveal] and [data-split] elements with data-inview once they scroll into view; app/motion.css animates the change.
// Render it last inside each page: its effect then runs after that page has hydrated, so React never sees the added attributes.
export function InView() {
  useEffect(() => {
    const onEnter: IntersectionObserverCallback = (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        if (el.hasAttribute("data-split")) numberLines(el);
        el.setAttribute("data-inview", "");
        observer.unobserve(el);
      }
    };
    // Headings wait until fully visible (Framer threshold 1); everything else starts as soon as it enters.
    const whole = new IntersectionObserver(onEnter, { threshold: 1 });
    const any = new IntersectionObserver(onEnter, { threshold: 0 });
    document
      .querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview]), [data-split]:not([data-inview])")
      .forEach((el) => (el.hasAttribute("data-full") ? whole : any).observe(el));
    return () => {
      whole.disconnect();
      any.disconnect();
    };
  }, []);

  return null;
}

// Words on the same rendered line share a --line index, so each line rises together.
function numberLines(el: HTMLElement) {
  let top: number | null = null;
  let line = -1;
  el.querySelectorAll<HTMLElement>(".split-word").forEach((word) => {
    if (word.offsetTop !== top) {
      top = word.offsetTop;
      line++;
    }
    word.style.setProperty("--line", String(line));
  });
}
