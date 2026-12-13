"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK } from "../lib/gsap";

const intro =
  "Hi, I'm Fachrifat. I build web and mobile apps, and at Virtus I keep enterprise endpoints, email gateways and identity systems secure.";

const facts = [
  { value: "3+", label: "Years building software" },
  { value: "10+", label: "Web and mobile apps shipped" },
  { value: "Now", label: "System Engineer at Virtus" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Photo: curtain opens, then a slow parallax inside the frame
        gsap.fromTo(
          ".ab-frame",
          { clipPath: "inset(100% 0% 0% 0% round 24px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            duration: 1.4,
            ease: "power4.inOut",
            scrollTrigger: { trigger: ".ab-frame", start: "top 85%" },
          }
        );
        gsap.fromTo(
          ".ab-photo",
          { yPercent: 6 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: ".ab-frame", start: "top bottom", end: "center center", scrub: true },
          }
        );
        gsap.fromTo(
          ".ab-circle",
          { scale: 0.6 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".ab-frame", start: "top bottom", end: "center center", scrub: true },
          }
        );
        gsap.fromTo(
          ".ab-back",
          { yPercent: 30 },
          {
            yPercent: -10,
            ease: "none",
            scrollTrigger: { trigger: ".ab-frame", start: "top bottom", end: "bottom top", scrub: true },
          }
        );

        // Words light up as you read
        gsap.fromTo(
          ".ab-word",
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: ".ab-text", start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
        gsap.from(".ab-fact", {
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ab-facts", start: "top 90%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative bg-background pt-12 pb-24 sm:pt-16 sm:pb-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <figure className="mx-auto w-full max-w-[460px] lg:max-w-none">
          <div
            className="ab-frame group relative aspect-[4/5] overflow-hidden rounded-[24px] border border-line bg-[#111]"
          >
            <span
              aria-hidden="true"
              className="ab-back pointer-events-none absolute inset-x-0 top-[4%] text-center font-display text-[clamp(120px,19vw,300px)] leading-none font-bold tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(201,204,209,0.22)]"
            >
              FZT
            </span>
            <div
              aria-hidden="true"
              className="ab-circle absolute bottom-[-18%] left-1/2 aspect-square w-[82%] -translate-x-1/2 rounded-full bg-red"
            />
            <div className="ab-photo absolute inset-x-0 bottom-0 h-[96%]">
              <Image
                src="/profile-cutout.webp"
                alt="Portrait of Fachrifat Zhafran Triyadi"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-contain object-bottom grayscale transition-[filter] duration-700 ease-out group-hover:grayscale-0 [@media(hover:none)]:grayscale-0"
              />
            </div>
            <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-background/80 px-3 py-1.5 text-xs text-silver backdrop-blur">
              Jakarta, Indonesia
            </span>
          </div>
          <figcaption className="mt-4 flex items-center justify-between text-sm text-muted">
            <span>Fachrifat Zhafran Triyadi</span>
            <span className="hidden sm:inline">Hover the photo</span>
          </figcaption>
        </figure>

        <div>
          <p className="mb-6 flex items-center gap-3 text-sm text-silver">
            <span className="h-px w-10 bg-red" />
            About me
          </p>
          <p className="ab-text font-display text-[clamp(30px,3.6vw,58px)] leading-[1.08] font-medium tracking-[-0.03em]">
            {intro.split(" ").map((w, i) => (
              <span key={i} className="ab-word">
                {w}{" "}
              </span>
            ))}
          </p>
          <div className="ab-facts mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {facts.map((f) => (
              <div key={f.label} className="ab-fact border-t border-line pt-4">
                <div className="font-display text-3xl font-bold text-red sm:text-4xl">{f.value}</div>
                <div className="mt-1 text-sm text-silver">{f.label}</div>
              </div>
            ))}
          </div>
          <a
            href="https://www.linkedin.com/in/fachrifat-zhafran-triyadi-29a44925a/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-full border border-line px-6 text-foreground transition-colors hover:border-red hover:text-red"
          >
            Connect on LinkedIn
            <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor" className="h-4 w-4" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
