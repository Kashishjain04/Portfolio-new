import { skills } from "@/data/content";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" tone="mist" title="What I work with" lead="Grouped by where it sits in the stack, backend first.">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <div key={g.area} className="bg-bg p-6">
            <h3 className={`font-display text-[20px] font-medium ${i === 0 ? "text-accent" : ""}`}>{g.area}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className={`rounded-md px-2.5 py-1 text-[14px] ${i === 0 ? "bg-accent/15 font-medium text-ink" : "bg-mist text-ink"}`}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
