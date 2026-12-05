import { useId, useState } from "react";

// A toy rules engine: the idea behind the flag service in a few lines, not its real code.
type Ctx = { user: string; team: string; country: string };
type Rule = { label: string; test: (c: Ctx) => boolean | null };

function bucket(id: string) {
  // FNV-1a hash, so the same user always lands in the same bucket.
  let h = 0x811c9dc5;
  for (const ch of id) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % 100;
}

const rules: Rule[] = [
  { label: 'team is "magna"', test: (c) => (c.team === "magna" ? true : null) },
  {
    label: "country in [PS, JO], 50% rollout",
    test: (c) => (["PS", "JO"].includes(c.country) ? bucket(c.user) < 50 : null),
  },
  { label: "default", test: () => false },
];

function evaluate(c: Ctx) {
  for (let i = 0; i < rules.length; i++) {
    const r = rules[i].test(c);
    if (r !== null) return { value: r, rule: i };
  }
  return { value: false, rule: rules.length - 1 };
}

const field =
  "mt-1.5 w-full rounded-xl border-2 border-line bg-bg px-3.5 py-2.5 font-mono text-[0.95rem] text-ink outline-none focus:border-signal";

export default function Playground() {
  const [ctx, setCtx] = useState<Ctx>({ user: "shipper-1042", team: "procurement", country: "PS" });
  const id = useId();
  const result = evaluate(ctx);
  const b = bucket(ctx.user);
  const key = `${ctx.user}|${ctx.team}|${ctx.country}`;

  return (
    <div className="rounded-[2rem] border border-line bg-bg p-6 sm:p-10">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="text-3xl font-semibold tracking-tight">Try a rules engine</h3>
          <p className="mt-3 max-w-[46ch] leading-relaxed text-muted">
            A toy version of the idea, not the real service's code. Change who's asking and watch which rule decides whether{" "}
            <code className="font-mono text-ink">new-tender-grid</code> is on for them.
          </p>

          <div className="mt-8 space-y-5">
            <label className="block" htmlFor={`${id}-user`}>
              <span className="text-sm font-semibold">User ID</span>
              <input
                id={`${id}-user`}
                className={field}
                value={ctx.user}
                spellCheck={false}
                onChange={(e) => setCtx({ ...ctx, user: e.target.value })}
              />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="block" htmlFor={`${id}-team`}>
                <span className="text-sm font-semibold">Team</span>
                <select id={`${id}-team`} className={field} value={ctx.team} onChange={(e) => setCtx({ ...ctx, team: e.target.value })}>
                  <option value="procurement">procurement</option>
                  <option value="magna">magna</option>
                  <option value="finance">finance</option>
                </select>
              </label>
              <label className="block" htmlFor={`${id}-country`}>
                <span className="text-sm font-semibold">Country</span>
                <select
                  id={`${id}-country`}
                  className={field}
                  value={ctx.country}
                  onChange={(e) => setCtx({ ...ctx, country: e.target.value })}
                >
                  {["PS", "JO", "DE", "US"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="space-y-3">
            {rules.map((r, i) => {
              const hit = i === result.rule;
              const skipped = i < result.rule;
              return (
                <li
                  key={r.label}
                  className={`flex items-center justify-between gap-4 rounded-xl border-2 px-5 py-4 font-mono text-sm transition-colors sm:text-base ${
                    hit ? "border-signal/70 bg-signal/10" : "border-line"
                  } ${skipped ? "opacity-50" : ""}`}
                >
                  <span>
                    <span className="text-muted">rule {i + 1}</span> {r.label}
                  </span>
                  <span className={`shrink-0 text-[0.8125rem] sm:text-sm ${hit ? "text-signal-text" : "text-muted"}`}>
                    {hit ? "matched" : skipped ? "no match" : "not reached"}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-xl border border-line bg-surface px-6 py-5">
            <p className="font-mono text-sm leading-6 text-muted">
              bucket(&quot;{ctx.user || " "}&quot;) = {b}
              <br />
              serving new-tender-grid to this user
            </p>
            <p key={key} aria-live="polite" className="text-4xl font-semibold tracking-tight [animation:fade-up_.35s_ease-out]">
              <span className={result.value ? "text-signal-text" : ""}>{String(result.value)}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
