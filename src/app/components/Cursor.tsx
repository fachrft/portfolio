"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

/**
 * Red dot + trailing ring. The ring grows over links and buttons, and shows a
 * label over anything with data-cursor="Label". Mouse/trackpad only.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || still || !dot.current || !ring.current) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2, overwrite: "auto" });
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button");
      if (!t) return;
      const text = t.dataset.cursor ?? "";
      setLabel(text);
      gsap.to(ring.current, {
        width: text ? 104 : 64,
        height: text ? 104 : 64,
        backgroundColor: text ? "rgba(215,25,32,1)" : "rgba(215,25,32,0.15)",
        borderColor: text ? "rgba(215,25,32,1)" : "rgba(215,25,32,0.9)",
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(dot.current, { scale: text ? 0 : 0.5, duration: 0.25 });
    };

    const out = (e: PointerEvent) => {
      const from = (e.target as Element | null)?.closest("[data-cursor], a, button");
      const to = (e.relatedTarget as Element | null)?.closest?.("[data-cursor], a, button");
      if (!from || from === to) return;
      setLabel("");
      gsap.to(ring.current, {
        width: 40,
        height: 40,
        backgroundColor: "rgba(215,25,32,0)",
        borderColor: "rgba(201,204,209,0.6)",
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(dot.current, { scale: 1, duration: 0.25 });
    };

    const hide = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const down = () => gsap.to(ring.current, { scale: "-=0.25", duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: "+=0.25", duration: 0.2 });

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div
        ref={ring}
        className="pointer-events-none fixed top-0 left-0 z-[200] flex opacity-0 h-10 w-10 items-center justify-center rounded-full border border-silver/60"
      >
        <span className="text-[13px] leading-none font-medium tracking-wide whitespace-nowrap text-white">{label}</span>
      </div>
      <div ref={dot} className="pointer-events-none fixed top-0 left-0 z-[201] opacity-0 h-2 w-2 rounded-full bg-red" />
    </div>
  );
}
