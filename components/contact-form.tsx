"use client";

import { AtSign, MessageSquare, UserRound, type LucideIcon } from "lucide-react";

// shortcut: no backend, so the form opens the visitor's mail app with the message filled in; upgrade to a form service or route handler if submissions should be stored.
export function ContactForm({ email }: { email: string }) {
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name"));
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${data.get("message")}\n\n${name} (${data.get("email")})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-10 flex max-w-[360px] flex-col gap-2.5 text-left">
      <Field icon={UserRound} name="name" label="Name" autoComplete="name" />
      <Field icon={AtSign} name="email" label="Email" type="email" autoComplete="email" />
      <label className="relative block">
        <span className="sr-only">Message</span>
        <MessageSquare className="pointer-events-none absolute left-5 top-[19px] size-4 text-muted" aria-hidden />
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Message"
          className="block w-full resize-none rounded-[28px] bg-surface py-4 pl-12 pr-5 text-body outline-brand placeholder:text-muted focus-visible:outline-2"
        />
      </label>
      <button
        type="submit"
        className="group relative isolate mt-1 h-[58px] cursor-pointer overflow-hidden rounded-full bg-brand text-body font-semibold text-white"
      >
        <span aria-hidden className="absolute inset-0 -z-10 bg-black/11 opacity-0 transition-opacity duration-400 ease-spring-hover group-hover:opacity-100" />
        Send message
      </button>
    </form>
  );
}

type FieldProps = { icon: LucideIcon; name: string; label: string; type?: string; autoComplete: string };

function Field({ icon: Icon, name, label, type = "text", autoComplete }: FieldProps) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <Icon className="pointer-events-none absolute left-5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder={label}
        className="block h-[58px] w-full rounded-full bg-surface pl-12 pr-5 text-body outline-brand placeholder:text-muted focus-visible:outline-2"
      />
    </label>
  );
}
