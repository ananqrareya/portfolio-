import { useEffect, useState } from "react";
import { profile } from "../content";
import { useFlags } from "../flags";
import portrait from "../assets/anan.webp";

function Letters({ word, offset }: { word: string; offset: number }) {
  return (
    <span className="block whitespace-nowrap" aria-hidden>
      {[...word].map((ch, i) => (
        <span key={i} style={{ ["--i" as string]: i + offset }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { flags } = useFlags();
  const [on, setOn] = useState(false);

  // The page's opening moment: the name and the rest fade in once.
  useEffect(() => {
    const t = setTimeout(() => setOn(true), flags["reduce-motion"] ? 0 : 200);
    return () => clearTimeout(t);
    // Runs once, on first load.
  }, []);

  return (
    <header id="top" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]"
      />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[88rem] items-center gap-12 px-5 pt-10 pb-12 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-14">
        {/* Left: who I am */}
        <div className="lg:col-span-7">
          <div className="hero-fade flex items-center gap-4" data-on={on}>
            {/* Small photo on phones; the large one takes over from lg up */}
            <img
              src={portrait}
              alt=""
              width={56}
              height={70}
              className="aspect-[4/5] w-14 rounded-lg border border-line object-cover object-top lg:hidden"
            />
            <p className="text-lg leading-snug">
              {profile.role}
              <br />
              <span className="text-muted">
                {profile.company}, {profile.location}
              </span>
            </p>
          </div>

          <h1
            data-on={on}
            className="hero-name mt-8 -ml-[0.04em] text-[clamp(3.5rem,min(10.5vw,22svh),10.5rem)] leading-[0.9] tracking-[-0.045em] lg:mt-10"
          >
            <span className="sr-only">{profile.name}</span>
            <Letters word="Anan" offset={0} />
            <Letters word="Qrareya" offset={4} />
          </h1>

          <div className="hero-fade mt-10 max-w-[56ch] space-y-4" data-on={on}>
            {profile.intro.map((line, i) =>
              i === 0 ? (
                <p key={i} className="text-xl leading-snug font-medium text-ink sm:text-2xl">
                  {line}
                </p>
              ) : (
                <p key={i} className="text-lg leading-relaxed text-muted">
                  {line}
                </p>
              ),
            )}
          </div>

          <div className="hero-fade mt-9 flex flex-wrap gap-3" data-on={on}>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center rounded-full bg-ink px-6 py-3 font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Download CV (PDF)
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-ink"
            >
              Email me
            </a>
          </div>
        </div>

        {/* Right: the portrait, large on desktop */}
        <div className="hero-fade hidden justify-end lg:col-span-5 lg:flex" data-on={on}>
          <div className="relative w-full max-w-[22rem]">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-signal/90" />
            <img
              src={portrait}
              alt="Portrait of Anan Qrareya"
              width={300}
              height={400}
              className="relative aspect-[3/4] w-full rounded-3xl border border-line bg-surface object-cover object-top"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
