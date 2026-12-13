"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, MOTION_OK } from "../lib/gsap";

const legs = [
  "M-3 -3 L-13 -13 L-17 -4",
  "M-3 -1 L-15 -6 L-21 2",
  "M-3 1 L-15 5 L-20 14",
  "M-3 3 L-12 13 L-14 22",
  "M3 -3 L13 -13 L17 -4",
  "M3 -1 L15 -6 L21 2",
  "M3 1 L15 5 L20 14",
  "M3 3 L12 13 L14 22",
];

/** A spider hanging from a thread that lowers into view and swings with scroll speed. */
export default function HangingSpider({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const swing = el.querySelector<SVGGElement>(".hs-swing")!;
        const thread = el.querySelector<SVGLineElement>(".hs-thread")!;
        const body = el.querySelector<SVGGElement>(".hs-body")!;
        gsap.set(swing, { svgOrigin: "60 0" });

        // lower on a thread when the section comes in
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 85%" } })
          .fromTo(thread, { attr: { y2: 0 } }, { attr: { y2: 170 }, duration: 1.6, ease: "bounce.out" }, 0)
          .fromTo(body, { y: -170 }, { y: 0, duration: 1.6, ease: "bounce.out" }, 0);

        const rot = gsap.quickTo(swing, "rotation", { duration: 1.2, ease: "elastic.out(1, 0.3)" });
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => rot(gsap.utils.clamp(-28, 28, self.getVelocity() / -90)),
          onScrubComplete: () => rot(0),
        });
        const idle = gsap.to(body, { rotation: 6, svgOrigin: "60 170", yoyo: true, repeat: -1, duration: 1.8, ease: "sine.inOut" });
        return () => {
          st.kill();
          idle.kill();
        };
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 120 220" className="h-full w-full overflow-visible">
        <g className="hs-swing">
          <line className="hs-thread" x1="60" y1="0" x2="60" y2="170" stroke="#0a0a0a" strokeWidth="1.2" />
          <g className="hs-body">
            <g transform="translate(60 182) rotate(180)">
              <g fill="none" stroke="#0a0a0a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {legs.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <ellipse cx="0" cy="-10" rx="5" ry="5" fill="#0a0a0a" />
              <ellipse cx="0" cy="4" rx="8" ry="10" fill="#0a0a0a" />
              <path d="M-2.6 0 L2.6 0 L0 4 Z M-2.6 8 L2.6 8 L0 4 Z" fill="#f2f2f2" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
