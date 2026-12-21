import { Fragment, type CSSProperties } from "react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "blockquote";
  className?: string;
  /** "heading": words rise 26px with a tween; "body": 18px with a soft spring (Framer's two text effects) */
  variant?: "heading" | "body";
  y?: number;
  start?: number;
  stagger?: number;
  duration?: number;
};

// Framer-style text appear: words rise line by line once the element is in view. <InView> assigns each word its line.
export function SplitText({ text, as: Tag = "p", className, variant = "heading", y, start = 0, stagger, duration = 0.4 }: Props) {
  const heading = variant === "heading";
  const style = {
    "--split-y": `${y ?? (heading ? 26 : 18)}px`,
    "--split-start": `${start}s`,
    "--split-stagger": `${stagger ?? (heading ? 0.08 : 0.07)}s`,
    "--split-dur": `${duration}s`,
    "--split-ease": heading ? "var(--ease-text)" : "var(--ease-spring-text)",
  } as CSSProperties;

  return (
    <Tag className={className} style={style} data-split="" data-full={heading ? "" : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="split-word">{word}</span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
