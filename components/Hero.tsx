import { site, socials } from "@/data/content";
import Terminal from "./Terminal";
import { ArrowUpRight, Download } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <p className="mb-5 flex items-center gap-2 text-[15px] text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {site.role} · {site.location}
          </p>
          <h1 className="font-display text-[44px] font-medium leading-[1.02] tracking-tight sm:text-[52px]">
            {site.name}
          </h1>
          <p className="mt-5 max-w-xl font-display text-[22px] leading-snug sm:text-[26px]">{site.headline}</p>
          <p className="mt-5 max-w-xl text-[17px] text-muted">{site.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-on-accent transition-opacity hover:opacity-90">
              See my work
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium transition-colors hover:bg-mist">
              <Download /> Resume
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted underline-offset-4 hover:text-ink hover:underline">
                  {s.label} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="text-muted underline-offset-4 hover:text-ink hover:underline">{site.email}</a>
            </li>
          </ul>
        </div>

        <Terminal />
      </div>
    </section>
  );
}
