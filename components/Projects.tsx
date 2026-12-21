import { earlierWork, featured, moreProjects, type Project } from "@/data/content";
import Section from "./Section";
import { Tags } from "./Experience";
import { ArrowUpRight } from "./Icons";

const kindLabel: Record<Project["kind"], string> = {
  mobile: "Mobile app",
  web: "Web app",
  backend: "Backend",
  iot: "Hardware",
};

function Links({ p }: { p: Project }) {
  const links = p.links.filter((l) => l.href);
  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: ${l.label}`} className="inline-flex min-h-[44px] items-center gap-1 font-medium text-accent underline-offset-4 hover:underline">
            {l.label} <ArrowUpRight />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Things I've built" lead="Side projects where I owned everything from the data model to deployment.">
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((p) => (
          <article key={p.name} className="flex flex-col rounded-2xl border border-line bg-panel p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              <span className="rounded-md bg-ink px-2 py-0.5 font-medium text-bg">{kindLabel[p.kind]}</span>
              {p.status && <span className="rounded-md bg-accent/15 px-2 py-0.5 font-medium text-accent">{p.status}</span>}
            </div>
            <h3 className="mt-4 font-display text-[28px] font-medium leading-tight">{p.name}</h3>
            <p className="text-[16px] text-muted">{p.tagline}</p>
            <dl className="mt-5 space-y-3 text-[16px]">
              <div>
                <dt className="font-semibold">Problem</dt>
                <dd className="text-muted">{p.problem}</dd>
              </div>
              <div>
                <dt className="font-semibold">What I built</dt>
                <dd className="text-muted">{p.built}</dd>
              </div>
            </dl>
            <Tags items={p.stack} className="mt-5" />
            <div className="mt-auto pt-4"><Links p={p} /></div>
          </article>
        ))}
      </div>

      {moreProjects.length > 0 && (<>
      <h3 className="mb-6 mt-12 font-display text-[22px] font-medium">Also built</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p) => (
          <article key={p.name} className="flex flex-col rounded-xl border border-line p-5">
            <p className="text-[13px] text-muted">{kindLabel[p.kind]}</p>
            <h4 className="mt-1 text-[18px] font-semibold">{p.name}</h4>
            <p className="mt-1 text-[15px] text-muted">{p.built}</p>
            <Tags items={p.stack} className="mt-4" />
            <div className="mt-auto pt-2"><Links p={p} /></div>
          </article>
        ))}
      </div>
      </>)}

      {earlierWork.length > 0 && (
      <div className="mt-12 rounded-xl bg-mist p-5 sm:p-6">
        <h3 className="text-[16px] font-semibold">Earlier experiments</h3>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {earlierWork.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted underline-offset-4 hover:text-ink hover:underline">
                {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      )}
    </Section>
  );
}
