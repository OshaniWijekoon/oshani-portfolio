import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = { href: string; children: React.ReactNode };

// The template's blue call-to-action pill: on hover a dark wash fades in and the arrow disc turns 45° (spring).
export function PillButton({ href, children }: Props) {
  const className =
    "group relative isolate inline-flex h-[58px] items-center gap-4 overflow-hidden rounded-full border-2 border-brand bg-brand pl-6 pr-0.5 text-body font-semibold text-white";
  const inner = (
    <>
      <span aria-hidden className="absolute inset-0 -z-10 bg-black/11 opacity-0 transition-opacity duration-400 ease-spring-hover group-hover:opacity-100" />
      {children}
      <span className="grid size-[50px] place-items-center rounded-full bg-white text-brand transition-transform duration-400 ease-spring-hover group-hover:rotate-45">
        <ArrowUpRight className="size-5" aria-hidden />
      </span>
    </>
  );

  return href.startsWith("http") || href.endsWith(".pdf") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
