import Link from "next/link";
import { House } from "lucide-react";
import { site } from "@/content/site";

const item =
  "grid h-11 place-items-center px-3.5 text-body font-semibold text-white/60 transition-colors duration-200 ease-nav hover:text-white";

export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-[#3d3d3d]/85 p-1.5 shadow-[0_10px_30px_rgb(0_0_0/0.25)] backdrop-blur-md"
    >
      <Link href="/" aria-label="Home" className={item}>
        <House className="size-5" aria-hidden />
      </Link>
      <Link href="/projects" className={item}>
        Projects
      </Link>
      <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={item}>
        in
      </a>
      {/* Turns blue on hover, as in the template. */}
      <a
        href="#contact"
        className="grid h-11 place-items-center rounded-full bg-white px-5 text-body font-semibold text-ink transition-[background-color,color,box-shadow] duration-200 ease-nav hover:bg-brand hover:text-white hover:shadow-[0_4px_14px_rgb(42_41_255/0.45)]"
      >
        Contact
      </a>
    </nav>
  );
}
