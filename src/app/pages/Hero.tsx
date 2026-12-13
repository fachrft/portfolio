"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK, onReady } from "../lib/gsap";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Intro once the preloader has gone
        gsap.set(".hero-in", { yPercent: 110 });
        gsap.set(".hero-fade", { opacity: 0, y: 20 });
        const off = onReady(() => {
          gsap.to(".hero-in", { yPercent: 0, duration: 1.2, ease: "power4.out", stagger: 0.1 });
          gsap.to(".hero-fade", { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.5 });
        });

        // Scroll: fly through the headline
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=140%",
              pin: true,
              scrub: 1,
            },
          })
          .to(".hero-fade", { opacity: 0, duration: 0.2 }, 0)
          .to(".hero-l1", { yPercent: -260, opacity: 0, ease: "power2.in", duration: 1 }, 0)
          .to(".hero-l3", { yPercent: 260, opacity: 0, ease: "power2.in", duration: 1 }, 0)
          .to(".hero-l2", { scale: 9, ease: "power3.in", duration: 1 }, 0)
          .to(".hero-l2", { opacity: 0, duration: 0.25 }, 0.75)
          .to(".hero-glow", { scale: 2.4, opacity: 0, ease: "power2.in", duration: 1 }, 0);

        return off;
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const line = "block overflow-hidden pb-[0.04em]";

  return (
    <section
      id="home"
      ref={root}
      className="relative flex h-svh flex-col overflow-hidden bg-background px-5 pt-28 pb-8 sm:px-10"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute top-1/2 left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red/30"
      />

      <div className="hero-fade mx-auto flex w-full max-w-[1400px] flex-wrap justify-between gap-2 text-sm text-silver">
        <span>@fachrftzhafrn_</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-red" />
          Open to opportunities
        </span>
        <span className="hidden sm:inline">Jakarta, Indonesia</span>
      </div>

      <h1 className="flex flex-1 flex-col items-center justify-center text-center font-display text-[clamp(52px,min(15vw,21vh),230px)] leading-[0.86] font-bold tracking-[-0.06em]">
        <span className={`hero-l1 ${line}`}>
          <span className="hero-in block">
            Software <span className="text-red">&amp;</span>
          </span>
        </span>
        <span className={`hero-l2 ${line} will-change-transform`}>
          <span className="hero-in block text-silver">System</span>
        </span>
        <span className={`hero-l3 ${line}`}>
          <span className="hero-in block">Engineer</span>
        </span>
      </h1>

      <div className="hero-fade mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-6">
        <p className="max-w-sm text-base leading-relaxed text-silver sm:text-lg">
          I build web and mobile apps, and keep enterprise systems secure.
        </p>
        <span className="flex items-center gap-3 text-sm text-muted">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 block h-1/2 animate-[scrollcue_1.6s_ease-in-out_infinite] bg-red" />
          </span>
        </span>
      </div>
    </section>
  );
}
