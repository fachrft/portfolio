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
  const trail = useRef<HTMLCanvasElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || still || !dot.current || !ring.current || !trail.current) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3.out" });

    // Silk thread: a thin red line that follows the pointer and fades out
    const cv = trail.current!;
    const tctx = cv.getContext("2d")!;
    const LIFE = 420;
    const pts: { x: number; y: number; t: number }[] = [];
    let traf = 0;
    const sizeTrail = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeTrail();
    window.addEventListener("resize", sizeTrail);
    const drawTrail = () => {
      const now = performance.now();
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      tctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      tctx.lineCap = "round";
      for (let i = 1; i < pts.length; i++) {
        const a = 1 - (now - pts[i].t) / LIFE;
        tctx.strokeStyle = `rgba(215,25,32,${a * 0.75})`;
        tctx.lineWidth = 0.6 + a * 1.2;
        tctx.beginPath();
        tctx.moveTo(pts[i - 1].x, pts[i - 1].y);
        tctx.lineTo(pts[i].x, pts[i].y);
        tctx.stroke();
      }
      traf = pts.length ? requestAnimationFrame(drawTrail) : 0;
    };

    // Magnetic buttons: anything marked data-magnetic leans toward the pointer
    const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]")).map((el) => ({
      el,
      x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
      on: false,
    }));
    const pull = (e: PointerEvent) => {
      for (const m of mags) {
        const r = m.el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const near = Math.abs(dx) < r.width / 2 + 36 && Math.abs(dy) < r.height / 2 + 36;
        if (near) {
          m.on = true;
          m.x(dx * 0.3);
          m.y(dy * 0.4);
        } else if (m.on) {
          m.on = false;
          gsap.to(m.el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
        }
      }
    };

    const move = (e: PointerEvent) => {
      pull(e);
      pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (!traf) traf = requestAnimationFrame(drawTrail);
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
      cancelAnimationFrame(traf);
      window.removeEventListener("resize", sizeTrail);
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
      <canvas ref={trail} className="pointer-events-none fixed inset-0 z-[199] h-screen w-screen" />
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
