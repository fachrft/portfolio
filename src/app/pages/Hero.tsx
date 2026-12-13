"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, onReady } from "../lib/gsap";

const intro =
  "Hi, I'm Fachrifat. I build web and mobile apps, and at Virtus I keep enterprise endpoints, email gateways and identity systems secure.";

const facts = [
  { value: "3+", label: "Years building software" },
  { value: "10+", label: "Web and mobile apps shipped" },
  { value: "Now", label: "System Engineer at Virtus" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Intro once the preloader has gone
        gsap.set([".hero-line-in", ".hero-meta"], { yPercent: 110 });
        gsap.set(".hero-photo", { scale: 1.25 });
        const off = onReady(() => {
          gsap.to(".hero-line-in", { yPercent: 0, duration: 1.2, ease: "power4.out", stagger: 0.12 });
          gsap.to(".hero-meta", { yPercent: 0, duration: 1, ease: "power3.out", stagger: 0.06, delay: 0.3 });
          gsap.to(".hero-photo", { scale: 1, duration: 1.6, ease: "power3.out" });
        });

        // Scroll: zoom into the photo, then About appears over it
        const small = () =>
          window.innerWidth <= 700 ? "inset(29% 18% 22% 18% round 18px)" : "inset(22% 36% 16% 36% round 18px)";
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=230%",
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
          .to(".hero-hint", { opacity: 0, duration: 0.1 }, 0)
          .fromTo(
            ".hero-window",
            { clipPath: small },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 },
            0
          )
          .to(".hero-line-a", { xPercent: -120, ease: "power2.in", duration: 0.9 }, 0)
          .to(".hero-line-b", { xPercent: 120, ease: "power2.in", duration: 0.9 }, 0)
          .to(".hero-top", { opacity: 0, y: -30, duration: 0.3 }, 0)
          .to(".hero-shade", { opacity: 0.72, duration: 0.35 }, 0.72)
          .to(".hero-about", { opacity: 1, duration: 0.2 }, 0.88)
          .fromTo(".hero-word", { opacity: 0.1, y: 24 }, { opacity: 1, y: 0, stagger: 0.022, duration: 0.3 }, 0.92)
          .fromTo(".hero-fact", { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.3 }, 1.3);

        return off;
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={root}
      className="relative bg-background motion-safe:h-svh motion-safe:overflow-hidden"
    >
      <div className="relative h-svh overflow-hidden">
        <div className="hero-top absolute inset-x-0 top-24 z-20 mx-auto flex max-w-[1400px] flex-wrap justify-between gap-2 px-5 text-sm sm:px-10">
          <span className="overflow-hidden"><span className="hero-meta block text-silver">@fachrftzhafrn_</span></span>
          <span className="overflow-hidden"><span className="hero-meta block text-silver">Jakarta, Indonesia</span></span>
        </div>

        <h1 className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-5 pt-36 pb-12 font-display font-bold leading-[0.86] tracking-[-0.06em] sm:px-10 sm:pt-32">
          <span className="hero-line-a block overflow-hidden pb-[0.06em] text-[clamp(56px,11vw,190px)]">
            <span className="hero-line-in block">
              Software <span className="text-red">&amp;</span>
            </span>
          </span>
          <span className="hero-line-b block self-end overflow-hidden pb-[0.06em] text-right text-[clamp(56px,11vw,190px)]">
            <span className="hero-line-in block">
              System <span className="text-silver">Engineer</span>
            </span>
          </span>
        </h1>

        <div className="hero-window absolute inset-0 z-10 overflow-hidden bg-[#1a1a1a]">
          <div className="hero-photo absolute inset-x-0 top-0 h-full max-[700px]:h-[155%]">
            <Image
              src="/profile.jpg"
              alt="Portrait of Fachrifat Zhafran Triyadi"
              fill
              priority
              sizes="100vw"
              className="object-cover object-top grayscale contrast-[1.08] brightness-[0.92] min-[701px]:object-[center_20%]"
            />
          </div>
          <div className="hero-shade absolute inset-0 bg-background opacity-0" />
        </div>

        <p className="hero-hint absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 text-sm text-muted sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red" />
          Scroll to zoom in
        </p>
      </div>

      <div
        id="about"
        className="hero-about bg-background py-24 motion-safe:absolute motion-safe:inset-0 motion-safe:z-20 motion-safe:flex motion-safe:items-end motion-safe:bg-transparent motion-safe:pb-[10vh] motion-safe:opacity-0"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-10">
          <p className="mb-6 flex items-center gap-3 text-sm text-silver">
            <span className="h-px w-10 bg-red" />
            About me
          </p>
          <p className="max-w-[22ch] font-display text-[clamp(28px,4vw,60px)] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
            {intro.split(" ").map((w, i) => (
              <span key={i} className="hero-word inline-block">
                {w}&nbsp;
              </span>
            ))}
          </p>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {facts.map((f) => (
              <div key={f.label} className="hero-fact border-t border-white/20 pt-4">
                <div className="font-display text-3xl font-bold text-red sm:text-4xl">{f.value}</div>
                <div className="mt-1 text-sm text-silver">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
