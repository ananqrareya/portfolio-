import { earlierWork, profile, projects, type Project } from "../content";
import Section from "./Section";

function Links({ links }: { links: Project["links"] }) {
  return (
    <p className="mt-8 flex flex-wrap gap-3">
      {links.map((l, i) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center rounded-full px-5 py-2.5 font-medium transition-transform hover:-translate-y-0.5 ${
            i === 0 ? "bg-ink text-bg" : "border border-line hover:border-muted"
          }`}
        >
          {l.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}

// The graduation project has no live site to screenshot, so it gets a picture of who it connects.
function HealthcareArt() {
  const parties = ["Patients", "Doctors", "Labs", "Pharmacies"];
  return (
    <div aria-hidden className="dot-grid relative grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl border border-line bg-bg">
      <div className="grid grid-cols-2 gap-x-[22%] gap-y-[30%]">
        {parties.map((p) => (
          <span key={p} className="rounded-full border border-line bg-surface px-4 py-2 text-center text-sm font-semibold sm:text-lg">
            {p}
          </span>
        ))}
      </div>
      <span className="absolute grid size-24 place-items-center rounded-full bg-signal text-center text-sm leading-tight font-bold text-signal-ink sm:size-32 sm:text-base">
        One
        <br />
        platform
      </span>
    </div>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <article
      className="sticky rounded-[2rem] border border-line bg-surface p-6 shadow-[0_-12px_40px_-28px_rgb(0_0_0/0.35)] sm:p-10 lg:p-12"
      style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          {p.year && <p className="font-mono text-sm text-muted">{p.year}</p>}
          <h3 className="mt-2 text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.025em]">{p.name}</h3>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">{p.description}</p>
          <Links links={p.links} />
        </div>
        <div className="lg:col-span-7">
          {p.image ? (
            <div className="overflow-hidden rounded-2xl border border-line bg-[#060a09]">
              <img src={p.image.src} alt={p.image.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
          ) : (
            <HealthcareArt />
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro={<p>Work outside my day job, for real clients or as my graduation project.</p>}>
      <div className="space-y-[12vh]">
        {projects.map((p, i) => (
          <Card key={p.name} p={p} i={i} />
        ))}
      </div>

      <div className="mt-28 grid gap-8 lg:grid-cols-12">
        <h3 className="text-3xl font-semibold tracking-tight lg:col-span-4">Earlier work</h3>
        <div className="lg:col-span-8">
          <ul className="divide-y divide-line border-y border-line">
            {earlierWork.map((w) => (
              <li key={w.name}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
                >
                  <span>
                    <span className="block text-lg font-semibold transition-colors group-hover:text-link">{w.name}</span>
                    <span className="block text-muted">{w.note}</span>
                  </span>
                  <span className="font-semibold whitespace-nowrap text-link">
                    {w.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="prose-link inline-block py-2 font-semibold">
              See all repositories on GitHub
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
