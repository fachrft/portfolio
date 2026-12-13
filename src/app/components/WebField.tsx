"use client";

import { useEffect, useRef } from "react";

type Knot = { bx: number; by: number; x: number; y: number; vx: number; vy: number };

const SPOKES = 18;
const RINGS = 13;
const REACH = 170; // px around the pointer that pushes the strands

/**
 * A geometric web of spokes and sagging rings. Each crossing sits on a spring,
 * so the pointer pushes the strands and they wobble back like plucked string.
 */
export default function WebField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let web: Knot[][] = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h * 0.5;
      const maxR = Math.hypot(w, h) * 0.62;
      web = Array.from({ length: SPOKES }, (_, i) => {
        const a = (i / SPOKES) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
        return Array.from({ length: RINGS }, (_, j) => {
          const rr = maxR * Math.pow((j + 1) / RINGS, 1.35) * (1 + (Math.random() - 0.5) * 0.06);
          const bx = cx + Math.cos(a) * rr;
          const by = cy + Math.sin(a) * rr;
          return { bx, by, x: bx, y: by, vx: 0, vy: 0 };
        });
      });
      if (still) draw(0);
    };

    const strand = (x1: number, y1: number, x2: number, y2: number, sag: boolean) => {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const d = Math.hypot(mx - mouse.x, my - mouse.y);
      const hot = d < REACH ? 1 - d / REACH : 0;
      ctx.strokeStyle = hot
        ? `rgba(215,25,32,${0.25 + hot * 0.6})`
        : "rgba(201,204,209,0.13)";
      ctx.lineWidth = hot ? 1.2 : 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      if (sag) {
        // rings sag slightly toward the hub, like real silk
        ctx.quadraticCurveTo(mx + (cx - mx) * 0.07, my + (cy - my) * 0.07, x2, y2);
      } else {
        ctx.lineTo(x2, y2);
      }
      ctx.stroke();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const spoke of web) {
        for (let j = 0; j < spoke.length; j++) {
          const k = spoke[j];
          if (!still) {
            const breathe = Math.sin(t * 0.0006 + j * 0.45) * 1.2;
            let ax = (k.bx + breathe - k.x) * 0.045;
            let ay = (k.by + breathe - k.y) * 0.045;
            const dx = k.x - mouse.x;
            const dy = k.y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < REACH && d > 0.01) {
              const f = (1 - d / REACH) * 2.6;
              ax += (dx / d) * f;
              ay += (dy / d) * f;
            }
            k.vx = (k.vx + ax) * 0.86;
            k.vy = (k.vy + ay) * 0.86;
            k.x += k.vx;
            k.y += k.vy;
          }
        }
      }
      // spokes
      for (const spoke of web) {
        let px = cx;
        let py = cy;
        for (const k of spoke) {
          strand(px, py, k.x, k.y, false);
          px = k.x;
          py = k.y;
        }
      }
      // rings
      for (let j = 0; j < RINGS; j++) {
        for (let i = 0; i < SPOKES; i++) {
          const a = web[i][j];
          const b = web[(i + 1) % SPOKES][j];
          strand(a.x, a.y, b.x, b.y, true);
        }
      }
      // hub
      ctx.fillStyle = "rgba(215,25,32,0.9)";
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = (t: number) => {
      draw(t);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (still) draw(0);
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    build();
    if (!still) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
