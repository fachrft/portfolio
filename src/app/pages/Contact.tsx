"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";
import HangingSpider from "../components/HangingSpider";

const EMAIL = "fachrifat05@gmail.com";

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/fachrifat-zhafran-triyadi-29a44925a/" },
  { name: "GitHub", href: "https://github.com/fachrft" },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".ct-title",
          { scale: 2.6, opacity: 0.2 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 10%", scrub: true },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={root} data-nav-theme="red" className="halftone relative overflow-hidden bg-red text-background">
      <HangingSpider className="absolute top-0 right-[8%] h-[220px] w-[120px] sm:right-[14%]" />
      <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-10 sm:px-10 sm:pt-48">
        <p className="mb-8 flex items-center gap-3 text-sm text-background/80">
          <span className="h-px w-10 bg-background" />
          Contact
        </p>
        <h2 data-skew className="ct-title comic-dark origin-bottom-left font-display text-[clamp(52px,9.5vw,170px)] leading-[0.88] font-bold tracking-[-0.06em] text-white">
          Have an idea?
          <br />
          <span className="text-background">Let&apos;s build it together.</span>
        </h2>
        <p className="mt-10 max-w-lg text-lg text-background/85">
          I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your
          vision.
        </p>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-8">
          <a
            href={`mailto:${EMAIL}`}
            data-magnetic
            className="group inline-flex items-center gap-4 rounded-full bg-background px-8 py-5 font-display text-xl font-bold text-white transition-transform hover:scale-[1.03] sm:text-2xl"
          >
            {EMAIL}
            <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-red transition-transform group-hover:rotate-45" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
          <nav aria-label="Social" className="flex gap-8">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-display text-lg font-bold underline-offset-4 hover:underline"
              >
                {s.name} ↗
              </a>
            ))}
          </nav>
        </div>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-background/25 pt-6 text-sm">
          <span>© {new Date().getFullYear()} Fachrifat Zhafran Triyadi</span>
          <span>Software &amp; System Engineer · Jakarta</span>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 font-medium">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
