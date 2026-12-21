import { site, socials } from "@/data/content";
import CopyEmail from "./CopyEmail";
import { ArrowUpRight, Download } from "./Icons";

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-[#0b0b10] text-white dark:bg-[#03100a]">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 md:py-28">
        <h2 id="contact-title" className="max-w-3xl font-display text-[36px] font-medium leading-[1.05] tracking-tight sm:text-[52px]">
          Have a role or project in mind? Let&apos;s talk.
        </h2>
        <p className="mt-5 max-w-xl text-[17px] text-white/70">Email is the fastest way to reach me.</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${site.email}`} className="inline-flex min-h-[44px] items-center rounded-lg bg-[#1fd38a] px-5 py-3 font-medium text-[#04140c] transition-opacity hover:opacity-90">
            {site.email}
          </a>
          <CopyEmail email={site.email} />
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 font-medium hover:bg-white/10">
            <Download /> Resume
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1 text-white/80 underline-offset-4 hover:text-white hover:underline">
                {s.label} <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-16 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-[14px] text-white/60">
          <p>© {year} {site.name}</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </footer>
      </div>
    </section>
  );
}
