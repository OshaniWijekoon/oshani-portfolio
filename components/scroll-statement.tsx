"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";

// Words brighten one after another as the statement scrolls up the viewport (CSS reads --p, 0 → 1).
export function ScrollStatement({ paragraphs }: { paragraphs: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      // 0 when the block's top reaches 85% of the viewport, 1 when its bottom reaches 40%.
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.4;
      const p = (start - top) / (height + start - end);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const words = paragraphs.map((p) => p.split(" "));
  const total = words.flat().length;
  let index = 0;

  return (
    <div ref={ref} style={{ "--n": total } as CSSProperties} className="flex flex-col gap-[1.4em]">
      {paragraphs.map((paragraph, pi) => (
        <p key={pi}>
          <span className="sr-only">{paragraph}</span>
          <span aria-hidden>
            {words[pi].map((word, wi) => (
              <Fragment key={wi}>
                {wi > 0 && " "}
                <span className="scroll-word" style={{ "--i": index++ } as CSSProperties}>
                  {word}
                </span>
              </Fragment>
            ))}
          </span>
        </p>
      ))}
    </div>
  );
}
