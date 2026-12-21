"use client";

import { useState } from "react";
import { iconFor } from "@/components/icon-map";
import { fadeCard } from "@/lib/reveal";

type Item = { icon: string; title: string; text: string };

// One-open-at-a-time list (the template's services accordion): height, answer and icon animate together.
export function Accordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div>
      {items.map((item, i) => {
        const Icon = iconFor(item.icon);
        const isOpen = open === i;
        return (
          <div key={item.title} className="border-t border-line" {...fadeCard(0.1 * (i + 1))}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`accordion-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center gap-4 py-7 text-left"
              >
                <Icon className="size-5 shrink-0" aria-hidden />
                <span className="flex-1 text-lead font-semibold">{item.title}</span>
                <PlusMinus open={isOpen} />
              </button>
            </h3>
            <div
              id={`accordion-${i}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-accordion ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-7 text-body text-muted transition-opacity duration-300 ease-accordion ${isOpen ? "opacity-100" : "opacity-0"}`}
                >
                  {item.text}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Plus that spins into a minus.
function PlusMinus({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden
      className={`size-5 shrink-0 transition-transform duration-300 ease-accordion ${open ? "rotate-180" : ""}`}
    >
      <path d="M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M10 4v12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={`origin-center transition-transform duration-300 ease-accordion ${open ? "scale-y-0" : ""}`}
      />
    </svg>
  );
}
