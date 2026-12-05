import { useState } from "react";
import { profile } from "../content";
import { BigHeading } from "./Section";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const others = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    { label: "WhatsApp", href: profile.links.whatsapp },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-surface/60">
      <div className="mx-auto flex max-w-[88rem] flex-col gap-14 px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <BigHeading id="contact-title">Get in touch</BigHeading>
          </div>
          <p className="text-lg leading-relaxed text-muted lg:col-span-4 lg:pb-3">
            Email is the quickest way to reach me, whether it's about a role, a project or a question about my work.
          </p>
        </div>

        <div>
          <a
            href={`mailto:${profile.email}`}
            className="block text-[clamp(1.6rem,4.2vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.03em] break-all underline decoration-signal decoration-2 underline-offset-[0.18em] hover:decoration-4 sm:break-normal"
          >
            {profile.email}
          </a>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 text-lg">
            <button
              type="button"
              onClick={copy}
              className="cursor-pointer rounded-full bg-ink px-6 py-3 font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
            </button>
            {others.map((o) => (
              <a
                key={o.label}
                href={o.href}
                target="_blank"
                rel="noreferrer"
                className="inline-block py-2.5 font-medium text-link underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                {o.label}
              </a>
            ))}
            <span className="text-muted">{profile.phone}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
