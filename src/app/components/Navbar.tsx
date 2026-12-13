"use client";

import { useEffect, useState } from "react";
import SoundToggle from "./SoundToggle";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

function Logo() {
  return (
    <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="18" fill="#0a0a0a" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="17.25" stroke="#c9ccd1" strokeOpacity=".5" strokeWidth="1.5" />
      <path
        d="M12 43V21h11v3H15v6h7v3h-7v10zm13 0v-3l10-16h-9v-3h13v3L29 40h10v3zm18 0V24h-5v-3h14v3h-6v19z"
        fill="#f2f2f2"
      />
      <circle cx="51" cy="42" r="2.5" fill="#d71920" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-10">
          <a href="#home" aria-label="Back to top" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/10 bg-background/60 px-2 py-1.5 backdrop-blur-md lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative overflow-hidden rounded-full px-4 py-2 text-sm text-silver transition-colors hover:text-foreground"
              >
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">{l.name}</span>
                <span className="absolute inset-x-4 top-full block text-red transition-transform duration-300 group-hover:-translate-y-full" aria-hidden="true">
                  {l.name}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
          <SoundToggle />
          <a
            href="#contact"
            data-magnetic
            className="nav-cta hidden items-center gap-2 rounded-full bg-red px-5 py-3 text-sm font-medium text-white transition-colors duration-500 hover:bg-[#b5141a] lg:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-white" />
            Let&apos;s talk
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-background/60 backdrop-blur-md lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-background px-5 pb-10 transition-[clip-path] duration-700 ease-[cubic-bezier(.77,0,.18,1)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-line py-3 font-display text-5xl font-bold tracking-[-0.04em] text-foreground"
            >
              {l.name}
              <span className="font-sans text-sm font-normal text-red">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <p className="mt-8 text-sm text-muted">fachrifat05@gmail.com</p>
      </div>
    </>
  );
}
