"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, MOTION_OK } from "../lib/gsap";
import SkillWeb, { SkillRows, ALL_SKILLS } from "../components/SkillWeb";

const ticker = ["Web apps", "Mobile apps", "Automation", "Endpoint security", "Email security", "Identity"];

export default function Skills() {
  const intro = useRef<HTMLElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const dot = intro.current!.querySelector<HTMLElement>(".sk-dot")!;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: intro.current,
              start: "top top",
              end: "+=160%",
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              // The dot fills the screen with red near the end: flip the nav button
              onUpdate: (self) =>
                document.documentElement.classList.toggle("nav-red-intro", self.progress > 0.7),
              onLeave: () => document.documentElement.classList.remove("nav-red-intro"),
              onLeaveBack: () => document.documentElement.classList.remove("nav-red-intro"),
            },
          })
          .to(".sk-title", { opacity: 0, x: -80, duration: 0.35 }, 0.25)
          .to(".sk-sub", { opacity: 0, duration: 0.2 }, 0.1)
          .to(
            dot,
            {
              scale: () => (Math.hypot(window.innerWidth, window.innerHeight) * 2.3) / dot.offsetWidth,
              ease: "power3.in",
              duration: 1,
            },
            0
          );

        // Marquee speeds up with scroll and flips direction with it
        const loop = gsap.to(".sk-marquee", { xPercent: -50, ease: "none", duration: 30, repeat: -1 });
        loop.totalTime(loop.duration() * 100); // room to play backwards
        let dir = 1;
        const st = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (self.direction !== dir) dir = self.direction;
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 8);
            gsap.to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2, ease: "power2.out" });
          },
        });

        gsap.from(".sk-head", {
          y: 80,
          x: -60,
          rotation: -5,
          transformOrigin: "0% 0%",
          opacity: 0,
          duration: 1.3,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: panel.current, start: "top 80%" },
        });
        return () => st.kill();
      });
    });
    return () => {
      document.documentElement.classList.remove("nav-red-intro");
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="overflow-hidden border-y border-line bg-silver py-5 text-background">
        <div className="sk-marquee flex w-max gap-10 font-display text-3xl font-bold tracking-[-0.03em] whitespace-nowrap sm:text-4xl">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-10">
              {ticker.map((t) => (
                <span key={t + k} className="flex items-center gap-10">
                  {t}
                  <span className="text-red">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section
        id="skills"
        ref={intro}
        className="relative grid h-[70vh] place-items-center overflow-hidden bg-background motion-safe:h-svh"
      >
        <div className="flex flex-col items-center gap-4">
          <h2 className="flex items-baseline font-display text-[clamp(84px,19vw,300px)] leading-none font-bold tracking-[-0.065em]">
            <span className="sk-title">Skills</span>
            <span className="sk-dot ml-[0.03em] inline-block h-[0.17em] w-[0.17em] rounded-full bg-red" />
          </h2>
          <p className="sk-sub text-sm text-muted">Build with code. Secure what runs.</p>
        </div>
      </section>

      <section ref={panel} data-section="#skills" data-nav-theme="red" data-nav-start="top bottom" className="halftone relative bg-red pb-28 text-background sm:pb-36">
        <div className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-10 sm:pt-28">
          <div className="sk-head flex flex-wrap items-end justify-between gap-8">
            <h3 data-skew className="comic-dark max-w-[14ch] font-display text-[clamp(40px,6vw,92px)] leading-[0.95] font-bold tracking-[-0.05em] text-white">
              What I work with, day to day
            </h3>
            <div className="flex gap-8 sm:gap-12">
              {[
                ["24", "Skills"],
                ["3+", "Years learning"],
                ["∞", "Always learning"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display text-4xl font-bold text-white sm:text-5xl">{v}</div>
                  <div className="mt-1 text-sm text-background/80">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 sm:mt-20">
            <SkillWeb />
            <SkillRows />
            <div className="sr-only">
              <h4>Build</h4>
              <ul>
                {ALL_SKILLS.build.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <h4>Secure</h4>
              <ul>
                {ALL_SKILLS.secure.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
