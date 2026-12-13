"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, MOTION_OK } from "../lib/gsap";

const build = [
  { name: "JavaScript", icon: "/icon-skills/icons8-javascript.svg" },
  { name: "TypeScript", icon: "/icon-skills/icons8-typescript.svg" },
  { name: "React", icon: "/icon-skills/react.png" },
  { name: "Next.js", icon: "/icon-skills/icons8-next.js.svg" },
  { name: "Node.js", icon: "/icon-skills/nodejs.png" },
  { name: "Express.js", icon: "/icon-skills/expressjs.svg" },
  { name: "Flutter", icon: "/icon-skills/icons8-flutter-logo.svg" },
  { name: "Laravel", icon: "/icon-skills/laravel.png" },
  { name: "PHP", icon: "/icon-skills/php.png" },
  { name: "Inertia.js", icon: "/icon-skills/inertia.png" },
  { name: "MySQL", icon: "/icon-skills/mysql.png" },
  { name: "PostgreSQL", icon: "/icon-skills/postgresql.png" },
  { name: "Supabase", icon: "/icon-skills/supabase.png" },
  { name: "Linux", icon: "/icon-skills/linux.png" },
  { name: "GitHub", icon: "/icon-skills/github.png" },
  { name: "n8n", icon: "/icon-skills/n8n.svg" },
];

const secure = [
  "Trend Micro Vision One",
  "Apex One",
  "Deep Discovery Email Inspector",
  "Cloud Email Gateway Protection",
  "Phishing simulation",
  "Active Directory",
  "Exchange Online",
  "Patching and maintenance",
];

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
        gsap.from(".sk-tile", {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.04,
          scrollTrigger: { trigger: ".sk-build", start: "top 85%" },
        });
        gsap.from(".sk-chip", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.05,
          scrollTrigger: { trigger: ".sk-secure", start: "top 90%" },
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
                ["16+", "Technologies"],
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

          <div className="sk-build mt-16">
            <p className="mb-5 flex items-center gap-3 font-display text-lg font-bold text-white">
              <span className="h-px w-10 bg-white" />
              Build
            </p>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3 lg:grid-cols-8">
              {build.map((s) => (
                <div
                  key={s.name}
                  className="sk-tile group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-[#f2f2f2] p-2 transition-transform duration-300 hover:-translate-y-1"
                >
                  <Image
                    src={s.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="h-8 w-8 object-contain sm:h-12 sm:w-12"
                  />
                  <span className="text-center text-[11px] leading-tight font-medium text-background sm:text-sm">
                    {s.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="sk-secure mt-14">
            <p className="mb-5 flex items-center gap-3 font-display text-lg font-bold text-white">
              <span className="h-px w-10 bg-white" />
              Secure
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {secure.map((s) => (
                <span
                  key={s}
                  className="sk-chip rounded-full bg-[#f2f2f2] px-5 py-3 text-sm font-medium text-background sm:text-base"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
