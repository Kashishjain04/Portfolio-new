import { highlights } from "@/data/content";

export default function Highlights() {
  return (
    <section aria-label="Highlights" className="bg-accent text-on-accent">
      <ul className="mx-auto grid max-w-page gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 md:gap-10">
        {highlights.map((h) => (
          <li key={h.figure}>
            <p className="font-display text-[28px] font-bold leading-tight sm:text-[32px]">{h.figure}</p>
            <p className="mt-2 text-[16px] opacity-90">{h.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
