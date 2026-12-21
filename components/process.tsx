import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { reveal } from "@/lib/reveal";
import { Counter } from "@/components/counter";

const { process } = site;

// The template's "4 Step process" card: blue header with a count-up, then steps that open out from the centre line.
export function Process() {
  return (
    <section id="process" className="section">
      <div className="container-narrow rounded-[50px] border border-line bg-surface p-2">
        <div className="relative overflow-hidden rounded-[42px] bg-brand px-8 py-9 text-white sm:px-12">
          <div className="relative z-10 flex items-center gap-5 sm:gap-7">
            <Counter end={process.steps.length} className="text-[clamp(72px,18vw,104px)] leading-none font-semibold tracking-[-0.04em]" />
            <div className="max-w-[220px]">
              <p className="text-[22px] leading-tight font-semibold tracking-[-0.04em]">{process.title}</p>
              <p className="mt-2 text-small text-white/65">
                <span className="font-semibold text-white">{process.lead}</span> {process.text}
              </p>
            </div>
          </div>
          <Stairs />
        </div>

        <ol className="mt-2 flex flex-col gap-2">
          {process.steps.map((step, i) => {
            // Steps alternate which side holds the title; both sides slide outward from the centre.
            const titleLeft = i % 2 === 1;
            const title = <span className="text-[clamp(18px,4.4vw,22px)] leading-tight font-semibold tracking-[-0.04em]">{step.title}</span>;
            const text = <span className="text-[clamp(13px,3.4vw,15px)] leading-snug text-muted">{step.text}</span>;
            return (
              <li key={step.title} className="grid grid-cols-[1fr_auto_1fr] items-start gap-4 rounded-[40px] bg-white px-5 py-9 sm:gap-6 sm:px-9">
                <div className="text-right" {...reveal({ x: 30 })}>
                  {titleLeft ? title : text}
                </div>
                <div className="flex flex-col items-center gap-3">
                  <span aria-hidden className="size-6 rounded-full border-[7px] border-brand bg-white" {...reveal({ scale: 1.6, opacity: 1 })} />
                  <span className="text-body font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div {...reveal({ x: -30 })}>{titleLeft ? text : title}</div>
              </li>
            );
          })}
        </ol>

        <a href="#contact" className="group mx-auto flex w-fit items-center gap-1.5 py-6 text-small font-semibold">
          {process.cta}
          <ArrowUpRight className="size-4 text-brand transition-transform duration-400 ease-spring-hover group-hover:rotate-45" aria-hidden />
        </a>
      </div>
    </section>
  );
}

// Dotted cyan staircase climbing to the top-right corner of the header card.
function Stairs() {
  return (
    <svg
      viewBox="0 0 124 172"
      aria-hidden
      className="absolute bottom-0 right-10 hidden h-[172px] w-[124px] [mask-image:linear-gradient(to_top,black_55%,transparent)] sm:block"
    >
      <path
        d="M2 172V130H42V88H82V46H122V2"
        fill="none"
        stroke="var(--color-cyan)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="0 9"
      />
    </svg>
  );
}
