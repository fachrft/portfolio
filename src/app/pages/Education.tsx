"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";
import WebLine from "../components/WebLine";

const focus = ["Software development", "Computer networking", "Web and mobile applications", "IT Club mentor"];

export default function Education() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const chips = gsap.utils.toArray<HTMLElement>(".ed-chip");
        gsap
          .timeline({
            defaults: { ease: "power3.inOut" },
            scrollTrigger: {
              trigger: stage.current,
              start: "top top",
              end: "+=200%",
              pin: true,
              scrub: 1,
            },
          })
          // the giant 26 zooms out from filling the screen
          .fromTo(".ed-num", { scale: 7, opacity: 0.9 }, { scale: 1, opacity: 1, duration: 1.2 })
          .fromTo(".ed-title", { scale: 0.6, opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, duration: 0.6 }, 0.6)
          // the card slides in from the right and settles
          .fromTo(
            ".ed-card",
            { xPercent: 110, rotation: 8, scale: 0.85, opacity: 0 },
            { xPercent: 0, rotation: 0, scale: 1, opacity: 1, duration: 1 },
            0.9
          )
          // chips come in from alternating sides
          .fromTo(
            chips,
            { x: (i: number) => (i % 2 ? 260 : -260), opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, stagger: 0.12 },
            1.6
          )
          .to({}, { duration: 0.4 });
      });
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" className="overflow-x-clip bg-background pt-4">
      <WebLine flip />
      <div
        ref={stage}
        className="relative overflow-hidden px-5 pt-10 pb-24 sm:px-10 motion-safe:flex motion-safe:h-svh motion-safe:flex-col motion-safe:justify-center motion-safe:pt-24 motion-safe:pb-10"
      >
        <span
          aria-hidden="true"
          className="ed-num pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(220px,40vw,640px)] leading-none font-bold tracking-[-0.08em] text-transparent [-webkit-text-stroke:1.5px_rgba(215,25,32,0.4)] motion-safe:block"
        >
          26
        </span>

        <div className="relative mx-auto w-full max-w-[1400px]">
          <h2 data-skew className="ed-title mb-10 origin-left font-display text-[clamp(44px,7vw,110px)] leading-[0.95] font-bold tracking-[-0.06em] sm:mb-14">
            <span data-scramble className="comic">Education</span>
            <span className="text-red">.</span>
          </h2>

          <article className="ed-card relative overflow-hidden rounded-[28px] border border-line bg-[#111]/95 p-6 backdrop-blur-sm sm:p-12">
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
      </div>
    </section>
  );
}
