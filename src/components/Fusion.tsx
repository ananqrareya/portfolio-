import { fusion } from "../content";
import { useFlags } from "../flags";
import Playground from "./Playground";
import Section from "./Section";

function Box({ x, y, w, title, note, strong }: { x: number; y: number; w: number; title: string; note: string; strong?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={60}
        rx={10}
        fill={strong ? "var(--signal)" : "var(--surface)"}
        stroke={strong ? "var(--signal)" : "var(--line)"}
        strokeWidth={1.5}
      />
      <text x={x + 12} y={y + 26} fontSize={15} fontWeight={700} fill={strong ? "var(--signal-ink)" : "var(--ink)"}>
        {title}
      </text>
      <text x={x + 12} y={y + 45} fontSize={13.5} fill={strong ? "var(--signal-ink)" : "var(--muted)"}>
        {note}
      </text>
    </g>
  );
}

const paths = {
  svcToApi: "M138 46 H156",
  engToUi: "M138 182 H156",
  apiToEngine: "M296 46 H300 Q309 46 309 58 V102 Q309 114 318 114",
  uiToEngine: "M296 182 H300 Q309 182 309 170 V126 Q309 114 318 114",
};

function Packet({ path, dur, begin }: { path: string; dur: string; begin: string }) {
  return (
    <circle r={4.5} fill="var(--signal)">
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={path} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
    </circle>
  );
}

function Diagram() {
  const { flags } = useFlags();
  const live = !flags["reduce-motion"];
  return (
    <figure className="rounded-[2rem] border border-line bg-bg p-5 sm:p-8">
      <svg viewBox="0 0 450 230" role="img" aria-labelledby="fusion-diagram-title" className="h-auto w-full font-sans">
        <title id="fusion-diagram-title">
          Freightos services ask the feature flag service's evaluation API for flag values. Engineers manage flags and rules in a web interface behind Google sign-in. Both
          sides use the same rules engine.
        </title>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
          </marker>
        </defs>

        {[paths.svcToApi, paths.engToUi, paths.apiToEngine, paths.uiToEngine].map((d) => (
          <path key={d} d={d} fill="none" stroke="var(--muted)" strokeWidth={1.5} markerEnd="url(#arrow)" />
        ))}

        <Box x={2} y={16} w={136} title="12 services" note="Is this flag on?" />
        <Box x={2} y={152} w={136} title="Engineers" note="Google sign-in" />
        <Box x={160} y={16} w={136} title="Evaluation API" note="Returns a variation" />
        <Box x={160} y={152} w={136} title="Web interface" note="Flags and rules" />
        <Box x={322} y={84} w={126} title="Rules engine" note="Who gets what" strong />

        {live && (
          <g aria-hidden>
            <Packet path={paths.svcToApi + " " + paths.apiToEngine.replace("M296", "L296")} dur="2.4s" begin="0s" />
            <Packet path={paths.svcToApi + " " + paths.apiToEngine.replace("M296", "L296")} dur="2.4s" begin="1.2s" />
            <Packet path={paths.engToUi + " " + paths.uiToEngine.replace("M296", "L296")} dur="3.6s" begin="0.2s" />
          </g>
        )}
      </svg>
      <figcaption className="mt-4 text-sm text-muted">Services read flags, engineers change them, one rules engine decides.</figcaption>
    </figure>
  );
}

export default function Fusion() {
  return (
    <Section
      id="fusion"
      className="bg-surface/60"
      title={
        <>
          Feature flag service
          <span className="block mt-1 text-[0.5em] leading-[1.1] tracking-[-0.02em] text-muted">an in-house replacement for LaunchDarkly</span>
        </>
      }
      intro={<p>Freightos, Oct 2025 to Feb 2026. Built with one other engineer during my internship. Now in production.</p>}
    >
      <dl className="grid gap-6 sm:grid-cols-3 sm:gap-10">
        {fusion.facts.map((f) => (
          <div key={f.value} className="border-l-2 border-signal pl-4">
            <dt className="text-lg font-semibold">{f.value}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{f.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
        <div className="space-y-7 lg:col-span-5">
          {[
            ["The problem", fusion.problem],
            ["What we built", fusion.built],
            ["Moving 12 services", fusion.migration],
          ].map(([h, t]) => (
            <div key={h}>
              <h3 className="text-xl font-bold tracking-tight">{h}</h3>
              <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{t}</p>
            </div>
          ))}
        </div>
        {/* The diagram's labels get too small on phones; the text above says the same */}
        <div className="hidden sm:block lg:col-span-7">
          <Diagram />
        </div>
      </div>

      <div className="mt-14">
        <Playground />
      </div>
    </Section>
  );
}
