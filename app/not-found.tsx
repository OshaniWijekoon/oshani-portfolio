import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { InView } from "@/components/in-view";

export default function NotFound() {
  return (
    <section className="section">
      <SectionHeading
        as="h1"
        title="Page not found"
        text={
          <Link href="/" className="underline underline-offset-4">
            Back to the home page
          </Link>
        }
      />
      <InView />
    </section>
  );
}
