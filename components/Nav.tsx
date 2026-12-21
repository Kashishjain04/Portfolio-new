"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/content";
import { Close, Menu, Moon, Sun } from "./Icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 font-display text-[17px] font-bold">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-[14px] text-on-accent">KJ</span>
          <span>{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-md px-3 py-2 text-[15px] text-muted transition-colors hover:text-ink">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-11 w-11 place-items-center rounded-lg text-muted transition-colors hover:bg-mist hover:text-ink"
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="hidden rounded-lg bg-ink px-4 py-2.5 text-[15px] font-medium text-bg transition-opacity hover:opacity-85 sm:inline-block">
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-lg text-ink hover:bg-mist md:hidden"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-bg px-5 pb-4 pt-2 md:hidden">
          {[...links, { href: site.resume, label: "Resume" }].map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 text-[17px]">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
