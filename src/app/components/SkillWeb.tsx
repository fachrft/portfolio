"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK } from "../lib/gsap";

type Group = "build" | "secure";
type Node = { name: string; group: Group; ring: number; x: number; y: number };

const BUILD = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express.js", "Flutter", "Laravel",
  "PHP", "Inertia.js", "MySQL", "PostgreSQL", "Supabase", "Linux", "GitHub", "n8n",
];
const SECURE_INNER = ["Trend Micro Vision One", "Deep Discovery Email Inspector", "Cloud Email Gateway Protection", "Active Directory"];
const SECURE_OUTER = ["Apex One", "Phishing simulation", "Exchange Online", "Patching and maintenance"];

const r2 = (v: number) => Math.round(v * 100) / 100;

// Lay names out on an arc of an ellipse centred on the hub (all values in % of the box)
function arc(names: string[], group: Group, ring: number, from: number, to: number, rx: number, ry: number): Node[] {
  return names.map((name, i) => {
    const a = ((from + ((to - from) * (i + 0.5)) / names.length) * Math.PI) / 180;
    // rounded so the server and the browser print identical numbers (avoids hydration mismatches)
    return { name, group, ring, x: r2(50 + rx * Math.cos(a)), y: r2(50 + ry * Math.sin(a)) };
  });
}

const RINGS: Node[][] = [
  arc(BUILD.slice(0, 5), "build", 0, 125, 235, 17, 22),
  arc(BUILD.slice(5, 10), "build", 1, 112, 248, 30, 36),
  arc(BUILD.slice(10), "build", 2, 104, 256, 43, 47),
  arc(SECURE_INNER, "secure", 0, -45, 45, 17, 22),
  arc(SECURE_OUTER, "secure", 2, -60, 60, 43, 47),
];
const NODES = RINGS.flat();

const sag = (a: Node, b: Node) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  return `M${a.x} ${a.y} Q${r2(mx + (50 - mx) * 0.08)} ${r2(my + (50 - my) * 0.08)} ${b.x} ${b.y}`;
};

/** Skills as a web: every skill is a node strung to the FZT hub. Build on the left, Secure on the right. */
export default function SkillWeb() {
  const root = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState("");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 75%" } })
          .from(".sw-hub", { scale: 0, rotation: -90, duration: 0.8, ease: "back.out(2)" })
          .fromTo(".sw-spoke", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.025, ease: "power3.out" }, 0.2)
          .fromTo(".sw-ring", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.02, ease: "power2.out" }, 0.6)
          .from(".sw-pill", { scale: 0, opacity: 0, duration: 0.6, stagger: { each: 0.03, from: "random" }, ease: "back.out(2.2)" }, 0.35)
          .from(".sw-legend", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.4);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="relative mx-auto hidden h-[700px] w-full xl:block">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        {RINGS.map((ring, r) =>
          ring.slice(1).map((b, i) => (
            <path
              key={`ring-${r}-${i}`}
              className="sw-ring"
              d={sag(ring[i], b)}
              pathLength={1}
              strokeDasharray="1"
              fill="none"
              stroke="rgba(10,10,10,0.28)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))
        )}
        {NODES.map((n) => {
          const on = hover === n.name;
          return (
            <path
              key={`spoke-${n.name}`}
              className="sw-spoke transition-[stroke,stroke-width] duration-300"
              d={`M50 50 L${n.x} ${n.y}`}
              pathLength={1}
              strokeDasharray="1"
              fill="none"
              stroke={on ? "#ffffff" : "rgba(10,10,10,0.38)"}
              strokeWidth={on ? 2.5 : 1}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      <div className="sw-hub absolute top-1/2 left-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-background text-center shadow-[0_0_0_10px_rgba(10,10,10,0.15)]">
        <span className="font-display text-3xl font-bold tracking-[-0.05em] text-white">
          FZT<span className="text-red">.</span>
        </span>
        <span className="mt-0.5 text-[11px] text-silver">{NODES.length} skills</span>
      </div>

      <div className="sw-legend absolute top-0 left-0 flex items-center gap-3 font-display text-lg font-bold text-white">
        <span className="h-3 w-3 rounded-full bg-background ring-2 ring-white/60" />
        Build
        <span className="font-sans text-sm font-normal text-background/80">apps, APIs, automation</span>
      </div>
      <div className="sw-legend absolute top-0 right-0 flex items-center gap-3 font-display text-lg font-bold text-white">
        <span className="font-sans text-sm font-normal text-background/80">endpoints, email, identity</span>
        Secure
        <span className="h-3 w-3 rounded-full bg-white" />
      </div>

      {NODES.map((n, i) => {
        const on = hover === n.name;
        return (
          <span
            key={n.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%`, zIndex: on ? 2 : 1 }}
            onPointerEnter={() => setHover(n.name)}
            onPointerLeave={() => setHover("")}
          >
            <span className="block" style={{ animation: `float ${3 + (i % 5) * 0.4}s ${(i % 7) * -0.5}s ease-in-out infinite alternate` }}>
              <span className="sw-pill block">
                <span
                  className={`block cursor-default rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-transform duration-300 ${
                    n.group === "build" ? "bg-background text-white" : "bg-white text-background"
                  } ${on ? "scale-115 ring-2 ring-white" : ""}`}
                >
                  {n.name}
                </span>
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** Below xl: two giant rows of skills sliding in opposite directions. */
export function SkillRows() {
  const secure = [...SECURE_INNER, ...SECURE_OUTER];
  const row = (items: string[], white: boolean) =>
    [0, 1].map((k) => (
      <div key={k} className="flex shrink-0 items-center gap-6 pr-6">
        {items.map((s, i) => (
          <span key={s + k} className="flex items-center gap-6">
            <span
              className={
                i % 2 === 0
                  ? white
                    ? "text-white"
                    : "text-background"
                  : `text-transparent ${white ? "[-webkit-text-stroke:1.5px_#fff]" : "[-webkit-text-stroke:1.5px_#0a0a0a]"}`
              }
            >
              {s}
            </span>
            <span className={white ? "text-background" : "text-white"}>✦</span>
          </span>
        ))}
      </div>
    ));

  return (
    <div aria-hidden="true" className="-mx-5 flex flex-col gap-6 overflow-hidden sm:-mx-10 xl:hidden">
      <div>
        <p className="mb-2 px-5 font-display text-base font-bold text-white sm:px-10">Build</p>
        <div className="flex w-max animate-[marquee_45s_linear_infinite] font-display text-[clamp(44px,11vw,120px)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap">
          {row(BUILD, false)}
        </div>
      </div>
      <div>
        <p className="mb-2 px-5 font-display text-base font-bold text-white sm:px-10">Secure</p>
        <div className="flex w-max animate-[marquee-rev_45s_linear_infinite] font-display text-[clamp(44px,11vw,120px)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap">
          {row(secure, true)}
        </div>
      </div>
    </div>
  );
}

export const ALL_SKILLS = { build: BUILD, secure: [...SECURE_INNER, ...SECURE_OUTER] };
