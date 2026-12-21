import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import { reveal } from "@/lib/reveal";

// Case-study text blocks rise in as they scroll into view (the template's body text effect).
const rise = reveal({ y: 18, duration: 0.4, ease: "var(--ease-spring-text)" });

const components: MDXComponents = {
  p: (props) => <p {...props} {...rise} />,
  h2: (props) => <h2 {...props} {...rise} />,
  h3: (props) => <h3 {...props} {...rise} />,
  ul: (props) => <ul {...props} {...rise} />,
  // Images in MDX have unknown dimensions, so let them size to their own aspect ratio.
  img: ({ src, alt }) => (
    <Image
      src={String(src)}
      alt={alt ?? ""}
      width={0}
      height={0}
      sizes="(min-width: 600px) 550px, 100vw"
      className="h-auto w-full rounded-3xl"
    />
  ),
  a: ({ href = "", children }) =>
    href.startsWith("http") ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <a href={href}>{children}</a>
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
