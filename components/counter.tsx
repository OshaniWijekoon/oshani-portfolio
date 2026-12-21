"use client";

import { useEffect, useRef } from "react";

const STEP_MS = 300; // one integer every 300ms, close to the template's counter at 70% speed

// Counts up from 0 to `end` once it is fully in view. Server HTML shows the final number.
export function Counter({ end, className }: { end: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only reset if it starts off-screen, so a visitor never sees the number jump backwards.
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.textContent = "0";
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let n = 0;
        timer = window.setInterval(() => {
          el.textContent = String(++n);
          if (n >= end) window.clearInterval(timer);
        }, STEP_MS);
      },
      { threshold: 1 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [end]);

  return (
    <span ref={ref} className={className}>
      {end}
    </span>
  );
}
