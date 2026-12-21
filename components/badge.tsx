import type { CSSProperties } from "react";

type Props = {
  children: React.ReactNode;
  footer?: React.ReactNode;
  /** where the lanyard swings in from on load (Framer: -27deg on home, -17deg on case studies) */
  lanyardFrom?: string;
};

// The ID card on a lanyard that opens the home page and each case study.
export function Badge({ children, footer, lanyardFrom = "-27deg" }: Props) {
  return (
    <div className="container-narrow">
      <div aria-hidden className="intro-lanyard relative z-10 flex flex-col items-center" style={{ "--lanyard-from": lanyardFrom } as CSSProperties}>
        <div className="h-[30px] w-[52px] bg-brand" />
        <div className="h-11 w-16 rounded-lg bg-ink" />
        <div className="-mb-5 h-[26px] w-8 rounded-b-sm bg-[#0d0d0d]" />
      </div>
      <div className="intro-card relative rounded-[50px] border border-line bg-surface px-2 pb-2 pt-10">
        <div
          aria-hidden
          className="absolute left-1/2 top-3 h-[18px] w-[60px] -translate-x-1/2 rounded-full border border-line bg-white"
        />
        {children}
        {footer && <div className="px-6 pb-4 pt-6 text-center text-small text-muted">{footer}</div>}
      </div>
    </div>
  );
}
