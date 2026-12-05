import { useEffect, useState } from "react";
import { profile } from "../content";
import { useFlags } from "../flags";
import { useScrollPercent } from "../hooks";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#fusion", label: "Feature flags" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { flags, setFlag } = useFlags();
  const dark = flags["dark-theme"];
  const pct = useScrollPercent();
  const [open, setOpen] = useState(false);

  // Close the phone menu with Escape, or when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <nav aria-label="Main" className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[88rem] items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="-mx-2 rounded-lg px-2 py-2.5 font-bold tracking-tight whitespace-nowrap">
          {profile.name}
        </a>

        {/* Reading progress, shown as a rollout */}
        <div className="hidden items-center gap-3 font-mono text-[0.8125rem] text-muted sm:flex" aria-hidden>
          <span>rollout</span>
          <span className="relative h-1.5 w-24 overflow-hidden rounded-full bg-line lg:w-32">
            <span className="absolute inset-y-0 left-0 rounded-full bg-signal" style={{ width: `${pct}%` }} />
          </span>
          <span className="w-10 text-ink tabular-nums">{pct}%</span>
        </div>

        <ul className="ml-auto hidden items-center gap-1 text-[0.95rem] text-muted lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block rounded-lg px-3 py-2.5 transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <button
            type="button"
            onClick={() => setFlag("dark-theme", !dark)}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
          >
            {dark ? (
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>

          {/* Menu button: phones and tablets only */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg lg:hidden">
          <ul className="mx-auto max-w-[88rem] divide-y divide-line px-5 py-2 sm:px-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-lg font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
