import type { CSSProperties } from "react";

type Reveal = {
  x?: number;
  y?: number;
  scale?: number;
  /** starting opacity; Framer's zoom-ins start fully visible */
  opacity?: number;
  duration?: number;
  delay?: number;
  ease?: string;
};

/** Props for an element that animates from the given state when it scrolls into view (see app/motion.css). */
export function reveal({ x = 0, y = 0, scale = 1, opacity = 0, duration = 1, delay = 0, ease = "var(--ease-framer)" }: Reveal = {}) {
  return {
    "data-reveal": "",
    style: {
      "--reveal-x": `${x}px`,
      "--reveal-y": `${y}px`,
      "--reveal-scale": scale,
      "--reveal-opacity": opacity,
      "--reveal-dur": `${duration}s`,
      "--reveal-delay": `${delay}s`,
      "--reveal-ease": ease,
    } as CSSProperties,
  };
}

// The presets the Framer template uses, by what they animate.
export const fadeCard = (delay = 0.2) => reveal({ duration: 1.2, delay, ease: "var(--ease-spring-card)" });
export const zoomImage = (scale = 1.15) => reveal({ scale, opacity: 1, duration: 1.3, delay: 0.1 });
