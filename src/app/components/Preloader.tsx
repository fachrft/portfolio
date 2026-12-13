"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, markReady } from "../lib/gsap";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      setDone(true);
      markReady();
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.to(counter, {
      v: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
      },
    })
      .to(".pre-line", { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
      .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "+=0.15");

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-background p-5 text-foreground sm:p-10"
    >
      <div className="flex items-center justify-between font-display text-sm text-silver">
        <span>Fachrifat Zhafran Triyadi</span>
        <span>Software &amp; System Engineer</span>
      </div>
      <div>
        <div className="mb-6 h-px w-full bg-line">
          <div className="pre-line h-px w-full origin-left scale-x-0 bg-red" />
        </div>
        <div className="flex items-end justify-between">
          <span className="font-display text-sm text-muted">Loading</span>
          <span
            ref={num}
            className="font-display text-[22vw] leading-[0.8] font-bold tracking-[-0.06em] sm:text-[16vw]"
          >
            000
          </span>
        </div>
      </div>
    </div>
  );
}
