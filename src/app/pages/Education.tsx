"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";
import WebLine from "../components/WebLine";

const focus = ["Software development", "Computer networking", "Web and mobile applications", "IT Club mentor"];

export default function Education() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".ed-card", start: "top 80%" } });
        tl.from(".ed-card", {
          y: 90,
          x: 60,
          rotation: 5,
          transformOrigin: "100% 0%",
          opacity: 0,
          duration: 1.3,
          ease: "back.out(1.3)",
        })
          .from(".ed-num", { yPercent: 60, opacity: 0, duration: 1, ease: "power4.out" }, 0.3)
          .from(".ed-chip", { y: 20, opacity: 0, stagger: 0.07, duration: 0.5 }, 0.6);
        gsap.to(".ed-num", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={root} className="overflow-x-clip bg-background pb-28 sm:pb-40">
      <WebLine flip />
      <div className="mx-auto mt-10 max-w-[1400px] px-5 sm:px-10">
        <h2 data-skew className="mb-14 font-display text-[clamp(48px,8vw,130px)] leading-[0.95] font-bold tracking-[-0.06em] sm:mb-20">
          <span data-scramble className="comic">Education</span>
          <span className="text-red">.</span>
        </h2>

        <article className="ed-card relative overflow-hidden rounded-[28px] border border-line bg-[#111] p-6 sm:p-12">
          <span
            aria-hidden="true"
            className="ed-num pointer-events-none absolute -right-4 -bottom-10 font-display text-[clamp(160px,26vw,380px)] leading-none font-bold tracking-[-0.08em] text-transparent [-webkit-text-stroke:1.5px_rgba(215,25,32,0.45)]"
          >
            26
          </span>
          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-red/15 px-3 py-1 text-xs font-medium text-red">
                <span className="h-1.5 w-1.5 rounded-full bg-red" />
                Graduated
              </span>
              <h3 className="mt-5 font-display text-[clamp(28px,3.4vw,52px)] leading-[1.02] font-bold tracking-[-0.035em]">
                System Informatics, Network and Applications
              </h3>
              <p className="mt-3 text-lg text-foreground">SMK Negeri 26 Pembangunan Jakarta</p>
              <p className="text-sm text-muted">Jakarta, Indonesia · Vocational High School</p>
            </div>
            <div className="flex flex-col justify-end">
              <p className="leading-relaxed text-silver">
                Vocational high school focused on software development, networking and applications, where I also
                mentored the IT Club in web development.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {focus.map((f) => (
                  <span key={f} className="ed-chip rounded-full border border-line px-3 py-1.5 text-sm text-foreground">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
