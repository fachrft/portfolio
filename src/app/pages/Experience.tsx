"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";

const items = [
  {
    when: "Now",
    role: "System Engineer",
    place: "Virtus",
    text: "Deploying and supporting Trend Micro security for enterprise clients: Vision One endpoint protection, Apex One, Deep Discovery Email Inspector and Cloud Email Gateway Protection.",
  },
  {
    when: "3+ years",
    role: "Software Engineer",
    place: "Independent projects",
    text: "Building web and mobile apps end to end, from FoodIQ to Teachback AI, with React, Next.js, Laravel and Flutter.",
  },
  {
    when: "Graduated",
    role: "System Informatics, Network and Applications",
    place: "SMKN 26 Jakarta",
    text: "Vocational high school focused on software development, networking and applications.",
  },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".ex-title", {
          yPercent: 100,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        gsap.fromTo(
          ".ex-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".ex-list", start: "top 70%", end: "bottom 60%", scrub: true },
          }
        );
        gsap.utils.toArray<HTMLElement>(".ex-item").forEach((el) => {
          gsap.from(el, {
            y: 70,
            x: -50,
            rotation: -4,
            transformOrigin: "0% 0%",
            opacity: 0,
            duration: 1.2,
            ease: "back.out(1.4)",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={root} className="bg-background py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <h2 className="mb-14 overflow-hidden font-display text-[clamp(48px,8vw,130px)] leading-[0.95] font-bold tracking-[-0.06em] sm:mb-20">
          <span className="ex-title block">
            <span data-scramble className="comic">Experience</span>
            <span className="text-red">.</span>
          </span>
        </h2>

        <div className="ex-list relative pl-8 sm:pl-12">
          <div className="absolute top-2 bottom-2 left-0 w-0.5 bg-line" aria-hidden="true">
            <div className="ex-rail-fill absolute inset-0 origin-top bg-red" />
          </div>
          {items.map((it) => (
            <div
              key={it.role}
              className="ex-item grid gap-3 border-t border-line py-8 sm:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-10 sm:py-10"
            >
              <span className="font-display font-bold text-red">{it.when}</span>
              <div>
                <h3 className="font-display text-[clamp(24px,2.6vw,38px)] leading-tight font-bold tracking-[-0.03em]">
                  {it.role}
                </h3>
                <p className="mt-1 text-silver">{it.place}</p>
              </div>
              <p className="leading-relaxed text-muted">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
