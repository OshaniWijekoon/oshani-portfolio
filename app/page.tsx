import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "lucide-react";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { fadeCard, reveal, zoomImage } from "@/lib/reveal";
import { Badge } from "@/components/badge";
import { PillButton } from "@/components/pill-button";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { InView } from "@/components/in-view";
import { SplitText } from "@/components/split-text";
import { Accordion } from "@/components/accordion";
import { Ticker } from "@/components/ticker";
import { ScrollStatement } from "@/components/scroll-statement";
import { Process } from "@/components/process";
import { iconFor } from "@/components/icon-map";

// Desktop load-in timing for a hero block with the `intro-up` class (Framer appear effects).
const introUp = (delay: number, rise: number) => ({ "--intro-delay": `${delay}s`, "--intro-rise": `${rise}px` }) as CSSProperties;

export default async function Home() {
  const projects = await getProjects();
  const tools = site.skills.groups.flatMap((group) => group.items);

  return (
    <>
      <Badge
        footer={
          <span className="inline-flex items-center gap-1.5">
            <Navigation className="size-3.5 -scale-x-100" aria-hidden />
            Based in <span className="font-semibold text-ink">{site.location}</span>
          </span>
        }
      >
        <div className="rounded-[42px] bg-white p-6 shadow-[0_8px_30px_rgb(0_0_0/0.06)] sm:p-10">
          <div className="intro-up" style={introUp(0, 30)}>
            <div aria-hidden className="flex gap-2.5">
              <span className="h-1 flex-1 rounded-full bg-lime" />
              <span className="h-1 flex-1 rounded-full bg-lime" />
              <span className="h-1 flex-1 rounded-full bg-[#e9e9e9]" />
            </div>
            <div className="mt-10 flex items-center gap-4">
              <Image src={site.avatar} alt={site.name} width={60} height={60} priority className="size-[60px] rounded-full object-cover" />
              <div>
                <p className="text-[22px] leading-tight font-semibold tracking-[-0.04em]">{site.name}</p>
                <p className="text-small text-muted">{site.role}</p>
              </div>
            </div>
            <SplitText as="h1" text={site.hero.heading} className="mt-10 text-display font-semibold" />
          </div>
          <p className="intro-up mt-8 text-body text-muted" style={introUp(0.2, 30)}>
            {site.hero.text}
          </p>
          <div className="intro-up" style={introUp(0.25, 20)}>
            <div className="mt-10 flex flex-wrap gap-2.5">
              <PillButton href="#contact">Contact me</PillButton>
              <Link
                href="/projects"
                className="group relative isolate grid h-[58px] place-items-center overflow-hidden rounded-full bg-surface px-7 text-body font-semibold"
              >
                <span aria-hidden className="absolute inset-0 -z-10 bg-black/4 opacity-0 transition-opacity duration-400 ease-spring-hover group-hover:opacity-100" />
                My work
              </Link>
            </div>
          </div>
        </div>
      </Badge>

      <section aria-label={site.toolsLabel} className="intro-up container-narrow mt-[88px] text-center" style={introUp(0.3, 60)}>
        <p className="text-small text-muted">{site.toolsLabel}</p>
        <div className="mt-6">
          <Ticker items={tools} />
        </div>
      </section>

      <section className="section">
        <div className="container-narrow text-[clamp(20px,2.6vw,26px)] leading-[1.6] font-semibold tracking-[-0.03em]">
          <ScrollStatement paragraphs={site.statement} />
        </div>
      </section>

      <section id="projects" className="section">
        <SectionHeading
          title="My work"
          text={
            <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              {site.projectsNote}
            </a>
          }
        />
        <div className="container-main layout-cards layout-cards--two mt-16">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} className="aspect-[11/10]" sizes="(min-width: 810px) 450px, 100vw" />
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <SectionHeading title={site.about.title} text={site.about.text} />
        <div className="container-narrow mt-14">
          <Accordion items={site.services} />
        </div>
      </section>

      <Process />

      <section id="skills" className="section">
        <SectionHeading title={site.skills.title} text={site.skills.tagline} />
        <ul className="container-narrow mt-14 flex flex-col gap-2.5">
          {site.skills.groups.map((group) => {
            const Icon = iconFor(group.icon);
            return (
              <li key={group.name} className="flex items-start gap-4 rounded-[20px] bg-brand p-4 text-white" {...reveal({ x: -50, duration: 0.8 })}>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-brand">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-body font-semibold">{group.name}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full bg-white/15 px-3 py-1 text-small">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="education" className="section">
        <div className="container-narrow">
          <SplitText as="h2" text={site.education.title} className="text-lead font-semibold" y={14} start={0.2} stagger={0.11} />
          <SplitText text={site.education.present} variant="body" start={0.3} className="mt-4 text-body text-muted" />
          <ul className="mt-10">
            {site.education.items.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-line py-6 sm:grid-cols-[1fr_auto_auto]"
                {...fadeCard()}
              >
                <span className="text-body font-semibold">{item.title}</span>
                <span className="text-small font-semibold">{item.place}</span>
                <span className="text-small text-muted">{item.period}</span>
              </li>
            ))}
          </ul>

          <SplitText as="h3" text={site.certifications.title} className="mt-16 text-lead font-semibold" y={14} start={0.2} stagger={0.11} />
          <SplitText text={site.certifications.note} variant="body" start={0.3} className="mt-4 text-body text-muted" />
          <ul className="mt-10">
            {site.certifications.items.map((cert) => (
              <li key={cert.name} className="flex items-center gap-4 border-t border-line py-5" {...fadeCard()}>
                <Image
                  src={cert.logo}
                  alt={cert.issuer}
                  width={40}
                  height={40}
                  className="size-10 shrink-0 rounded-lg border border-line bg-white object-contain"
                />
                <span className="flex-1 text-body font-semibold">{cert.name}</span>
                <span className="text-right text-small text-muted">{cert.issuer}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-col items-start gap-6" {...fadeCard()}>
            <p className="text-body text-muted">{site.cv.text}</p>
            <PillButton href={site.resume}>{site.cv.title}</PillButton>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow relative overflow-hidden rounded-[40px] text-center text-white">
          <div className="absolute inset-0" {...zoomImage()}>
            <Image src="/images/contact-bg.jpg" alt="" fill sizes="(min-width: 600px) 550px, 100vw" className="object-cover" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/15 via-black/45 to-black/75" />
          <div className="relative flex min-h-[560px] flex-col items-center justify-center gap-6 px-8 py-16">
            <SplitText
              as="blockquote"
              text={`“${site.quote}”`}
              className="text-[clamp(26px,5vw,34px)] leading-tight font-semibold tracking-[-0.03em]"
              start={0.2}
              stagger={0.11}
            />
            <SplitText text={site.mission} variant="body" start={0.3} className="max-w-[360px] text-body text-white/75" />
            <div {...fadeCard(0.4)}>
              <PillButton href="/projects">View projects</PillButton>
            </div>
          </div>
        </div>
      </section>
      <InView />
    </>
  );
}
