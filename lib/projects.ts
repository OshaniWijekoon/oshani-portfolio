import fs from "node:fs";
import path from "node:path";
import type { MDXContent } from "mdx/types";

export type ProjectMeta = {
  title: string;
  subtitle?: string;
  order: number;
  cover: string;
  coverPosition?: string;
  summary?: string;
  /** false lists the project as a card without its own page */
  caseStudy?: boolean;
  details?: { icon: string; label: string; value: string }[];
  link?: { label: string; href: string };
  gallery?: { columns?: number; images: string[] };
};

export type Project = ProjectMeta & { slug: string; Body: MDXContent };

// Read synchronously at module scope so Cache Components prerenders it (see Next docs: caching.md).
const slugs = fs
  .readdirSync(path.join(process.cwd(), "content/projects"))
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, ""));

export async function getProject(slug: string): Promise<Project | null> {
  if (!slugs.includes(slug)) return null;
  const mod = await import(`@/content/projects/${slug}.mdx`);
  const meta = mod.frontmatter as ProjectMeta;
  // Fail the build on a malformed file rather than render a broken card.
  if (!meta?.title || typeof meta.order !== "number" || !meta.cover) {
    throw new Error(`content/projects/${slug}.mdx needs title, order and cover in its frontmatter`);
  }
  return { ...meta, slug, Body: mod.default };
}

export async function getProjects(): Promise<Project[]> {
  const projects = await Promise.all(slugs.map(getProject));
  return projects.filter((p): p is Project => p !== null).sort((a, b) => a.order - b.order);
}

export const hasPage = (p: ProjectMeta) => p.caseStudy !== false;
