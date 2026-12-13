"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";

/**
 * A strand of silk that "shoots" across the page when it scrolls into view
 * and sticks with a small web splat at the far end.
 */
export default function WebLine({ flip = false }: { flip?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 85%" } })
          .fromTo(".wl-path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power3.out" })
          .fromTo(
            ".wl-splat",
            { scale: 0, rotation: -40, transformOrigin: "50% 50%" },
            { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(2.2)" },
            "-=0.15"
          );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const spokes = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

  return (
    <div ref={root} aria-hidden="true" className={`relative h-20 w-full ${flip ? "-scale-x-100" : ""}`}>
      <svg viewBox="0 0 1000 80" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <path
          className="wl-path"
          d="M0 12 C 300 80, 650 70, 960 40"
          pathLength={1}
          strokeDasharray="1"
          fill="none"
          stroke="#d71920"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg viewBox="-30 -30 60 60" className="wl-splat absolute top-1/2 right-[2%] h-14 w-14 -translate-y-1/3">
        <g fill="none" stroke="#c9ccd1" strokeWidth="1" strokeLinecap="round">
          {spokes.map((a) => (
            <line key={a} x1="0" y1="0" x2={Math.cos(a) * 26} y2={Math.sin(a) * 26} />
          ))}
          {[9, 17, 25].map((r) => (
            <polygon
              key={r}
              points={spokes.map((a) => `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`).join(" ")}
            />
          ))}
        </g>
        <circle r="2.4" fill="#d71920" />
      </svg>
    </div>
  );
}
