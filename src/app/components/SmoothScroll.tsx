"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, onReady, MOTION_OK } from "../lib/gsap";
import { scramble } from "../lib/scramble";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      anchors: { duration: 1.6 },
    });

    // Drive Lenis from GSAP's ticker so pinned scenes stay in sync.
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);

    // Hold the page still until the preloader is gone.
    lenis.stop();
    const offReady = onReady(() => lenis.start());

    // Big headings marked data-skew lean with scroll speed
    const skewers = Array.from(document.querySelectorAll<HTMLElement>("[data-skew]")).map((el) =>
      gsap.quickTo(el, "skewY", { duration: 0.6, ease: "power3.out" })
    );
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onSkew = ({ velocity }: { velocity: number }) => {
      const k = gsap.utils.clamp(-7, 7, velocity * 0.35);
      skewers.forEach((s) => s(k));
    };
    if (!still) lenis.on("scroll", onSkew);

    // Headings marked data-scramble decrypt once when they scroll into view
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
        const text = el.textContent ?? "";
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => scramble(el, text, { duration: 1 }),
        });
      });
    });

    // Flip the nav button to black while the nav sits over a red section
    const navTriggers = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-theme="red"]')).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: el.dataset.navStart ?? "top 70px",
        end: "bottom 70px",
        onToggle: (self) => document.documentElement.classList.toggle("nav-red", self.isActive),
      })
    );

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      offReady();
      mm.revert();
      navTriggers.forEach((t) => t.kill());
      document.documentElement.classList.remove("nav-red");
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
