import { experience } from "@/data/content";
import Section from "./Section";

export default function Experience() {
  const [main, ...earlier] = experience;
  return (
    <Section id="experience" tone="mist" title="Where I&apos;ve worked" lead="Three years as a software engineer, after internships across web, mobile and iOS.">
      <article className="rounded-2xl border border-line bg-bg p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="font-display text-[26px] font-medium leading-tight">
            {main.title} <span className="text-muted">at</span> {main.company}
          </h3>
          <p className="text-[15px] text-muted">{main.start} to {main.end}{main.location ? ` · ${main.location}` : ""}</p>
        </div>
        {main.summary && <p className="mt-3 max-w-3xl text-[17px]">{main.summary}</p>}
        <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
          {main.points.map((p) => (
            <li key={p} className="flex gap-3 text-[16px] text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />{p}
            </li>
          ))}
        </ul>
        <Tags items={main.stack} className="mt-6" />
      </article>

      <h3 className="mb-4 mt-12 text-[16px] font-semibold">Before that: internships, 2021 to 2022</h3>
      <ul className="grid gap-x-8 gap-y-2 text-[15px] text-muted sm:grid-cols-2">
        {earlier.map((r) => (
          <li key={r.company}>
            <span className="text-ink">{r.title}</span>, {r.company} · {r.start.slice(-4) === r.end.slice(-4) ? r.end.slice(-4) : `${r.start.slice(-4)} to ${r.end.slice(-4)}`}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Tags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line px-2.5 py-1 text-[13px] text-muted">{t}</li>
      ))}
    </ul>
  );
}
