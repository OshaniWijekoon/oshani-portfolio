import Image from "next/image";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { SplitText } from "@/components/split-text";
import { fadeCard } from "@/lib/reveal";

const socials = [
  { label: "LinkedIn", href: site.contact.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: site.contact.whatsapp, Icon: WhatsAppIcon },
  { label: "GitHub", href: site.contact.github, Icon: GitHubIcon },
];

export function Contact() {
  return (
    <footer id="contact" className="section page-end">
      <div className="container-narrow flex flex-col items-center text-center" {...fadeCard()}>
        <Image src={site.avatar} alt={site.name} width={70} height={70} className="size-[70px] rounded-full object-cover" />
        <p className="mt-3 text-lead font-semibold">{site.name}</p>
        <p className="text-small text-muted">{site.role}</p>
        <ul className="mt-4 flex gap-2">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-[34px] place-items-center rounded-full bg-surface text-muted transition-colors hover:text-ink"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-narrow mt-10 rounded-[50px] border border-line bg-surface p-2">
        <div className="rounded-[42px] bg-white px-6 py-14 text-center shadow-[0_8px_30px_rgb(0_0_0/0.05)] sm:px-14">
          <SplitText as="h2" text={site.contactSection.title} className="text-title font-semibold" start={0.2} stagger={0.11} />
          <SplitText text={site.contactSection.text} variant="body" start={0.3} className="mt-4 text-body text-muted" />
          <ContactForm email={site.contact.email} />
          <p className="mt-12 text-small text-muted">Let’s chat!</p>
          <a href={site.contact.phoneHref} className="mt-3 block text-lead font-semibold">
            {site.contact.phone}
          </a>
          <a
            href={`mailto:${site.contact.email}`}
            className="mt-1 block break-words text-[clamp(20px,4.6vw,30px)] leading-tight font-semibold tracking-[-0.04em]"
          >
            {site.contact.email}
          </a>
        </div>
        <p className="py-6 text-center text-small text-muted">{site.footer}</p>
      </div>
    </footer>
  );
}
