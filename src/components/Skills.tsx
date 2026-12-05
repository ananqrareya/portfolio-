import { certifications, education, skills } from "../content";
import Section from "./Section";

export default function Skills() {
  return (
    <>
      <Section
        id="skills"
        title="Skills"
        intro={
          <p className="flex items-center gap-2.5">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-signal" />
            Highlighted: what I use every day.
          </p>
        }
      >
        <ol className="border-t border-line">
          {skills.map((s, i) => {
            const rest = s.items.filter((item) => !s.core.includes(item));
            return (
              <li
                key={s.group}
                className="group grid gap-5 border-b border-line py-9 transition-colors lg:grid-cols-12 lg:gap-12 lg:py-11"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-sm text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{s.group}</h3>
                  <p className="mt-2 max-w-[34ch] leading-relaxed text-muted">{s.note}</p>
                </div>

                <ul className="flex flex-wrap content-start gap-2.5 lg:col-span-8" aria-label={`${s.group} skills`}>
                  {s.core.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-signal/60 bg-signal/10 px-4 py-1.5 font-medium"
                    >
                      <span aria-hidden className="size-1.5 rounded-full bg-signal" />
                      {item}
                      <span className="sr-only">(every day)</span>
                    </li>
                  ))}
                  {rest.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line px-4 py-1.5 text-muted transition-colors hover:border-muted hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="education" title="Education">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Both columns start the same way: a small label and a line */}
          <div>
            <h3 className="border-b border-line pb-3 text-sm font-medium text-muted">Degree</h3>
            <div className="pt-5">
              <p className="text-lg font-semibold">{education.degree}</p>
              <p className="mt-1 text-muted">
                {education.school}, {education.period}
              </p>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">{education.coursework}</p>
            </div>
          </div>

          <div>
            <h3 className="border-b border-line pb-3 text-sm font-medium text-muted">Certifications</h3>
            <ul className="divide-y divide-line">
              {certifications.map((c) => (
                <li key={c.name} className="py-5 first:pt-5">
                  <p className="text-lg font-semibold">{c.name}</p>
                  <p className="mt-1 text-muted">
                    {c.issuer}, {c.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
