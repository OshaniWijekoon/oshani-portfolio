"use client";

import { useEffect, useRef } from "react";

const SPEED = 50; // px per second (Framer ticker velocity)
const HOVER_RATE = 0.4; // Framer hover modifier: slows to 40%

// Endless marquee that slows on hover and can be dragged, like the Framer ticker effect.
export function Ticker({ items }: { items: readonly string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anim = el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }], {
      duration: 1000,
      iterations: Infinity,
    });
    const setDuration = () => anim.effect?.updateTiming({ duration: (el.scrollWidth / 2 / SPEED) * 1000 });
    setDuration();
    const resize = new ResizeObserver(setDuration);
    resize.observe(el);

    let dragX: number | null = null;
    const slow = () => (anim.playbackRate = HOVER_RATE);
    const resume = () => (anim.playbackRate = 1);
    const down = (e: PointerEvent) => {
      dragX = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (dragX === null) return;
      const duration = Number(anim.effect?.getTiming().duration) || 1;
      // Dragging left moves the strip left, i.e. forward in time.
      const t = Number(anim.currentTime) + ((dragX - e.clientX) / SPEED) * 1000;
      anim.currentTime = ((t % duration) + duration) % duration;
      dragX = e.clientX;
    };
    const up = () => (dragX = null);

    el.addEventListener("pointerenter", slow);
    el.addEventListener("pointerleave", resume);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      anim.cancel();
      resize.disconnect();
      el.removeEventListener("pointerenter", slow);
      el.removeEventListener("pointerleave", resume);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
      {/* Two copies so translating by -50% loops seamlessly; padding (not gap) keeps both halves exactly equal. */}
      <div ref={track} className="flex w-max cursor-grab touch-pan-y select-none active:cursor-grabbing">
        {[...items, ...items].map((item, i) => (
          <span key={i} aria-hidden={i >= items.length} className="shrink-0 pr-9 text-[22px] font-semibold tracking-[-0.04em] text-ink/35">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
