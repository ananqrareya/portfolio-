import { useEffect, useRef, useState } from "react";
import { experience, type Job, type Role } from "../content";
import { useFlags } from "../flags";
import Section from "./Section";

function span(job: Job) {
  const first = job.roles[job.roles.length - 1].period.split(" – ")[0];
  const last = job.roles[0].period.split(" – ")[1];
  return `${first} – ${last}`;
}

function RoleBlock({ role, quick }: { role: Role; quick: boolean }) {
  const current = role.period.includes("Present");
  return (
    <li className="relative border-l-2 border-line pb-2 pl-7 sm:pl-9">
      <span
        aria-hidden
        className={`absolute top-2 -left-[9px] size-4 rounded-full border-4 border-bg ${current ? "bg-signal" : "bg-muted"}`}
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-mono text-sm text-muted tabular-nums">{role.period}</p>
        {current && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/15 px-2.5 py-0.5 text-[0.8125rem] font-medium">
            <span aria-hidden className="size-1.5 rounded-full bg-signal" />
            Current
          </span>
        )}
      </div>
      <h4 className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">{role.title}</h4>

      {quick ? (
        <p className="mt-3 max-w-[62ch] text-lg leading-relaxed">{role.summary}</p>
      ) : (
        <>
          <p className="mt-2 max-w-[62ch] leading-relaxed text-muted">{role.context}</p>
          <h5 className="sr-only">What I did</h5>
          <ul className="mt-6 space-y-4">
            {role.points.map((p) => (
              <li key={p.title} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <p className="font-semibold">{p.title}</p>
                <p className="max-w-[60ch] leading-relaxed text-muted">{p.detail}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      <h5 className="sr-only">Tools</h5>
      <ul className="mt-6 flex flex-wrap gap-2">
        {role.tools.map((t) => (
          <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
            {t}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Experience() {
  const { flags, setFlag } = useFlags();
  const quick = flags["quick-read"];
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLLIElement | null)[]>([]);

  // Whichever company is in the middle of the screen becomes the pinned one.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    blocks.current.forEach((b) => b && io.observe(b));
    return () => io.disconnect();
  }, [quick]);

  const job = experience[active];

  return (
    <Section
      id="experience"
      title="Experience"
    >
      {/* Quick read: a small switch, same as the page's other flags */}
      <button
        type="button"
        role="switch"
        aria-checked={quick}
        onClick={() => setFlag("quick-read", !quick)}
        className="group -mt-8 mb-10 inline-flex cursor-pointer items-center gap-3 py-2 lg:-mt-12"
      >
        <span
          aria-hidden
          className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border transition-colors duration-200 ${
            quick ? "border-signal bg-signal" : "border-line bg-surface"
          }`}
        >
          <span
            className={`inline-block size-4 rounded-full transition-transform duration-200 ${
              quick ? "translate-x-[1.1rem] bg-signal-ink" : "translate-x-[0.2rem] bg-muted"
            }`}
          />
        </span>
        <span className="text-muted transition-colors group-hover:text-ink">
          <span className="font-medium text-ink">Quick read:</span> one line per role
        </span>
      </button>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Pinned company, desktop only */}
        <aside className="hidden lg:col-span-4 lg:block" aria-label="Companies">
          <div className="sticky top-28">
            <div key={job.company} className="[animation:fade-up_.4s_ease-out]">
              <p className="text-[clamp(2.25rem,3.4vw,3.25rem)] leading-[1] font-semibold tracking-[-0.03em]">{job.company}</p>
              <p className="mt-3 text-muted">{job.place}</p>
              <p className="text-muted">{job.type}</p>
              <p className="mt-3 font-mono text-sm text-muted tabular-nums">{span(job)}</p>
            </div>

            <ol className="mt-10 border-l border-line">
              {experience.map((j, i) => (
                <li key={j.company}>
                  <a
                    href={`#job-${i}`}
                    aria-current={i === active ? "true" : undefined}
                    className={`-ml-px flex items-baseline justify-between gap-4 border-l-2 py-2 pr-2 pl-4 transition-colors ${
                      i === active ? "border-signal text-ink" : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    <span className="font-medium">{j.company}</span>
                    <span className="text-[0.8125rem] tabular-nums">{j.roles.length > 1 ? `${j.roles.length} roles` : "1 role"}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <ol className="lg:col-span-8">
          {experience.map((j, i) => (
            <li
              key={j.company}
              id={`job-${i}`}
              data-index={i}
              ref={(el) => {
                blocks.current[i] = el;
              }}
              className={`scroll-mt-28 ${i > 0 ? "mt-16 border-t border-line pt-16" : ""}`}
            >
              {/* Company header: visible on small screens, read by screen readers everywhere */}
              <div className="mb-8 lg:sr-only">
                <h3 className="text-3xl font-semibold tracking-tight">{j.company}</h3>
                <p className="mt-1 text-muted">
                  {j.place}, {j.type.toLowerCase()}
                </p>
              </div>

              <ol className="space-y-12">
                {j.roles.map((role) => (
                  <RoleBlock key={role.title} role={role} quick={quick} />
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
