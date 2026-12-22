import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hasPage, type Project } from "@/lib/projects";
import { fadeCard, zoomImage } from "@/lib/reveal";

type Props = { project: Project; className?: string; sizes: string };

// Fades in on scroll while its image settles from 1.15×; on hover the image grows to 1.05× and the arrow turns.
export function ProjectCard({ project, className = "", sizes }: Props) {
  const linked = hasPage(project);
  const body = (
    <>
      <div className="absolute inset-0" {...zoomImage()}>
        <Image
          src={project.cover}
          alt=""
          fill
          sizes={sizes}
          style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
          className="object-cover transition-transform duration-400 ease-spring-hover group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-x-1.5 bottom-1.5 flex items-center gap-4 rounded-[34px] bg-white p-1.5 shadow-[0_6px_24px_rgb(0_0_0/0.08)]">
        <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-surface text-small font-semibold">
          {String(project.order).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1 py-1">
          <span className="block text-body leading-tight font-semibold">{project.title}</span>
          {project.subtitle && <span className="block text-small text-muted">{project.subtitle}</span>}
        </span>
        {linked && (
          <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-surface transition-transform duration-400 ease-spring-hover group-hover:rotate-45">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        )}
      </div>
    </>
  );

  const cardClass = `group relative block overflow-hidden rounded-[40px] bg-surface ${className}`;
  return linked ? (
    <Link href={`/projects/${project.slug}`} className={cardClass} {...fadeCard()}>
      {body}
    </Link>
  ) : (
    <div className={cardClass} {...fadeCard()}>
      {body}
    </div>
  );
}