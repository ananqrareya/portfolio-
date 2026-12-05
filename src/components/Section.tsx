import type { ReactNode } from "react";
import { useInView } from "../hooks";

export function BigHeading({ id, children }: { id: string; children: ReactNode }) {
  // Observe the heading itself, wipe the inner span: a fully clipped element never counts as visible.
  const [ref, inView] = useInView<HTMLHeadingElement>(0.4);
  return (
    <h2 ref={ref} id={id} className="text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
      <span data-in={inView} className="wipe block">
        {children}
      </span>
    </h2>
  );
}

export default function Section({
  id,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line ${className}`}>
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <BigHeading id={`${id}-title`}>{title}</BigHeading>
          </div>
          {intro && <div className="text-lg leading-relaxed text-muted lg:col-span-4 lg:pb-3">{intro}</div>}
        </div>
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}
