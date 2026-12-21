import { education, recognition } from "@/data/content";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" title="Education and recognition">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <article key={e.degree} className="rounded-2xl border border-line p-6">
            <p className="text-[15px] text-muted">{e.years} · {e.place}</p>
            <h3 className="mt-2 font-display text-[22px] font-medium leading-snug">{e.degree}</h3>
            <p className="mt-1 text-[16px] text-muted">{e.school}</p>
          </article>
        ))}
        <article className="rounded-2xl border border-line p-6">
          <h3 className="font-display text-[22px] font-medium">Recognition</h3>
          <ul className="mt-3 space-y-2 text-[16px] text-muted">
            {recognition.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </article>
      </div>
    </Section>
  );
}
