import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, getProjects, hasPage } from "@/lib/projects";
import { Badge } from "@/components/badge";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { InView } from "@/components/in-view";
import { SplitText } from "@/components/split-text";
import { fadeCard, reveal, zoomImage } from "@/lib/reveal";
import { iconFor } from "@/components/icon-map";

// The whole page depends on the slug, so there is no shared shell to prefetch; each case study is prerendered on its own.
export const instant = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.filter(hasPage).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project || !hasPage(project)) notFound();

  const others = (await getProjects()).filter((p) => p.slug !== slug);
  const { Body, gallery, link } = project;

  return (
    <>
      <Badge
        lanyardFrom="-17deg"
        footer={
          link && (
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-ink">
              {link.label}
              <ArrowUpRight className="size-4 text-brand" aria-hidden />
            </a>
          )
        }
      >
        <div className="relative aspect-[532/364] overflow-hidden rounded-[42px]">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            priority
            sizes="(min-width: 600px) 534px, 100vw"
            style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
            className="object-cover"
          />
        </div>
        {project.details && (
          <ul className="mt-1 flex flex-col gap-1">
            {project.details.map((detail) => {
              const Icon = iconFor(detail.icon);
              return (
                <li key={detail.label} className="flex items-center gap-4 rounded-full bg-white p-2 pr-7">
                  <span className="grid size-[54px] shrink-0 place-items-center rounded-full bg-surface text-muted">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-small text-muted">{detail.label}</span>
                  <span className="ml-auto text-right text-body font-semibold">{detail.value}</span>
                </li>
              );
            })}
          </ul>
        )}
      </Badge>

      <section className="container-narrow mt-20">
        <SplitText as="h1" text={project.title} className="text-display font-semibold" duration={0.3} start={0.1} />
        {project.summary && <SplitText text={project.summary} variant="body" start={0.3} className="mt-6 text-body text-muted" />}
        <Link href="/projects" className="mt-8 inline-flex items-center gap-4 text-small font-semibold" {...reveal({ y: 20 })}>
          <span className="grid size-[52px] place-items-center rounded-full border border-line">
            <ArrowLeft className="size-5" aria-hidden />
          </span>
          Back to projects
        </Link>
      </section>

      {gallery && (
        <div className="container-wide layout-gallery mt-20" style={{ "--gallery-columns": gallery.columns ?? 2 } as React.CSSProperties}>
          {gallery.images.map((src, i) => (
            // Each screenshot fades in while settling from 1.15× (Framer image effect).
            <div key={src} className="overflow-hidden rounded-3xl border border-line" {...fadeCard(0.1)}>
              <Image
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                width={0}
                height={0}
                sizes="(min-width: 810px) 600px, 50vw"
                className="h-auto w-full"
                {...zoomImage()}
              />
            </div>
          ))}
        </div>
      )}

      <article className="container-narrow prose-case mt-20">
        <Body />
      </article>

      {others.length > 0 && (
        <section className="section">
          <SectionHeading title="More projects" />
          <div className="container-main layout-cards layout-cards--two mt-16">
            {others.map((other) => (
              <ProjectCard key={other.slug} project={other} className="aspect-[11/10]" sizes="(min-width: 810px) 450px, 100vw" />
            ))}
          </div>
        </section>
      )}
      <InView />
    </>
  );
}
