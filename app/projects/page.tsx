import type { Metadata } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { InView } from "@/components/in-view";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="section">
      <SectionHeading
        as="h1"
        title="My work"
        text={
          <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            {site.projectsNote}
          </a>
        }
      />
      <div className="container-narrow layout-cards mt-16">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} className="aspect-[11/9]" sizes="(min-width: 600px) 550px, 100vw" />
        ))}
      </div>
      <InView />
    </section>
  );
}
