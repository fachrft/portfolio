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
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Highlight the section in view
  useEffect(() => {
    const sections = [
      ...links.map((l) => document.querySelector<HTMLElement>(l.href)),
      ...Array.from(document.querySelectorAll<HTMLElement>("[data-section]")),
    ].filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) setActive(el.dataset.section ?? "#" + el.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const top = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive("");
    };
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  // Tuck the bar away while scrolling down, bring it back on the way up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last + 6 && y > 200) setHidden(true);
      else if (y < last - 6 || y < 200) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const chrome = "border border-white/10 bg-[#121212]/85 backdrop-blur-xl";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          hidden && !open ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-4 sm:px-10">
          <a href="#home" aria-label="Back to top" onClick={() => setOpen(false)} className="justify-self-start">
            <Logo />
          </a>

          <nav aria-label="Main" className={`hidden items-center gap-0.5 rounded-full p-1.5 xl:flex ${chrome}`}>
            {links.map((l) => {
              const on = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={on ? "location" : undefined}
                  className={`group relative flex items-center gap-2 overflow-hidden rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    on ? "bg-white/10 text-foreground" : "text-silver hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full bg-red transition-all duration-300 ${on ? "scale-100" : "-ml-3.5 scale-0"}`}
                  />
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">{l.name}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-full block text-red transition-transform duration-300 group-hover:-translate-y-full"
                    >
                      {l.name}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="col-start-3 flex items-center justify-self-end gap-2">
            <SoundToggle compact className={chrome} />
            <a
              href="#contact"
              data-magnetic
              className="nav-cta hidden h-11 items-center gap-2 rounded-full bg-red px-5 text-sm font-medium text-white transition-colors duration-500 hover:bg-[#b5141a] lg:inline-flex"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Let&apos;s talk
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={`flex h-11 w-11 items-center justify-center rounded-full xl:hidden ${chrome}`}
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
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-background px-5 pb-10 transition-[clip-path] duration-700 ease-[cubic-bezier(.77,0,.18,1)] sm:px-10 xl:hidden ${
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
