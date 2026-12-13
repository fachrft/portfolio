"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK, onReady } from "../lib/gsap";
import { scramble } from "../lib/scramble";
import NetworkField from "../components/NetworkField";

const clockFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function JakartaClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setTime(clockFmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const words = gsap.utils.toArray<HTMLElement>(".hero-scr");
        const cancels: (() => void)[] = [];

        // Intro once the preloader has gone: lines rise while the text decrypts
        gsap.set(".hero-in", { yPercent: 110 });
        gsap.set(".hero-fade", { opacity: 0, y: 20 });
        const off = onReady(() => {
          gsap.to(".hero-in", { yPercent: 0, duration: 1.2, ease: "power4.out", stagger: 0.1 });
          gsap.to(".hero-fade", { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.5 });
          words.forEach((el, i) => cancels.push(scramble(el, el.dataset.text ?? "", { duration: 1.4, delay: i * 0.12 })));
        });

        // Scroll: fly through the headline
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", pin: true, scrub: 1 },
          })
          .to(".hero-fade", { opacity: 0, duration: 0.2 }, 0)
          .to(".hero-net", { opacity: 0, scale: 1.3, ease: "power2.in", duration: 1 }, 0)
          .to(".hero-l1", { yPercent: -260, opacity: 0, ease: "power2.in", duration: 1 }, 0)
          .to(".hero-l3", { yPercent: 260, opacity: 0, ease: "power2.in", duration: 1 }, 0)
          .to(".hero-l2", { scale: 9, ease: "power3.in", duration: 1 }, 0)
          .to(".hero-l2", { opacity: 0, duration: 0.25 }, 0.75)
          .to(".hero-glow", { scale: 2.4, opacity: 0, ease: "power2.in", duration: 1 }, 0);

        return () => {
          off();
          cancels.forEach((c) => c());
        };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const line = "block overflow-hidden pb-[0.04em]";
  const corner = "hero-fade flex items-center gap-2";

  return (
    <section
      id="home"
      ref={root}
      className="relative flex h-svh flex-col overflow-hidden bg-background px-5 pt-28 pb-8 sm:px-10"
    >
      <NetworkField className="hero-net pointer-events-none absolute inset-0 h-full w-full" />
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute top-1/2 left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red/30"
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-2 text-sm text-silver sm:grid-cols-3">
        <span className={corner}>@fachrftzhafrn_</span>
        <span className={`${corner} justify-end sm:justify-center`}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
          </span>
          Open to opportunities
        </span>
        <span className={`${corner} hidden justify-end sm:flex`}>
          Currently <span className="text-foreground">System Engineer @ Virtus</span>
        </span>
      </div>

      <h1
        aria-label="Software & System Engineer"
        className="relative flex flex-1 flex-col items-center justify-center text-center font-display text-[clamp(52px,min(15vw,21vh),230px)] leading-[0.86] font-bold tracking-[-0.06em]"
      >
        <span aria-hidden="true" className={`hero-l1 ${line}`}>
          <span className="hero-in block">
            <span className="hero-scr" data-text="Software">Software</span>{" "}
            <span className="hero-scr text-red" data-text="&">&amp;</span>
          </span>
        </span>
        <span aria-hidden="true" className={`hero-l2 ${line} will-change-transform`}>
          <span className="hero-in hero-scr block text-silver" data-text="System">
            System
          </span>
        </span>
        <span aria-hidden="true" className={`hero-l3 ${line}`}>
          <span className="hero-in hero-scr block" data-text="Engineer">
            Engineer
          </span>
        </span>
      </h1>

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-2 items-end gap-6 sm:grid-cols-3">
        <p className="hero-fade col-span-2 max-w-sm text-base leading-relaxed text-silver sm:col-span-1 sm:text-lg">
          I build web and mobile apps, and keep enterprise systems secure.
        </p>
        <span className={`${corner} text-sm text-muted sm:justify-center`}>
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 block h-1/2 animate-[scrollcue_1.6s_ease-in-out_infinite] bg-red" />
          </span>
        </span>
        <span className={`${corner} justify-end text-sm text-silver`}>
          Jakarta <span className="text-foreground"><JakartaClock /></span>
        </span>
      </div>
    </section>
  );
}
