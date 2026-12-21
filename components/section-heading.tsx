import { reveal } from "@/lib/reveal";
import { SplitText } from "@/components/split-text";

type Props = { title: string; text?: React.ReactNode; as?: "h1" | "h2" };

// Section title rises line by line; the line under it follows with the softer body effect.
export function SectionHeading({ title, text, as = "h2" }: Props) {
  const textClass = "mx-auto mt-5 max-w-[460px] text-body text-muted";
  return (
    <div className="container-narrow text-center">
      <SplitText as={as} text={title} className="text-title font-semibold" start={0.2} stagger={0.11} />
      {typeof text === "string" ? (
        <SplitText text={text} variant="body" start={0.3} className={textClass} />
      ) : (
        text && (
          <p className={textClass} {...reveal({ y: 18, duration: 0.4, delay: 0.3, ease: "var(--ease-spring-text)" })}>
            {text}
          </p>
        )
      )}
    </div>
  );
}
