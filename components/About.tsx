import { about } from "@/data/content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="Backend first, full stack when it helps">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-5 text-[17px] leading-relaxed">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          {about.outside && <p className="text-muted">{about.outside}</p>}
        </div>
        <aside aria-labelledby="now-title" className="self-start rounded-2xl border border-line bg-panel p-6">
          <h3 id="now-title" className="flex items-center gap-2 font-display text-[20px] font-medium">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            What I&apos;m working on now
          </h3>
          <ul className="mt-4 space-y-3 text-[16px] text-muted">
            {about.now.map((n) => (
              <li key={n} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />{n}</li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
