"use client";

import { useEffect, useRef } from "react";
import { drawSpider } from "../lib/spider";

const W = 90;

/**
 * A spider on a thread along the right edge that travels with the scroll:
 * it rappels down as you scroll down, turns and climbs when you scroll up,
 * and swings when you scroll fast. It joins once the hero is behind you.
 */
export default function ScrollSpider() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let h = 0;
    let raf = 0;
    let last = window.scrollY;
    let vel = 0;
    let sway = 0;
    let swayV = 0;
    let angle = Math.PI / 2;
    let gait = 0;
    let moving = 0;
    let alpha = 0;
    let y = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      h = window.innerHeight;
      cv.width = W * dpr;
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const dy = window.scrollY - last;
      last = window.scrollY;
      vel += (dy - vel) * 0.2;

      // join once About is on screen
      const about = document.getElementById("about");
      const show = about ? about.getBoundingClientRect().top < window.innerHeight * 0.7 : false;
      alpha += ((show ? 1 : 0) - alpha) * 0.08;

      const top = 96;
      const bottom = h - 80;
      const target = top + p * (bottom - top);
      y += (target - y) * 0.15;

      if (!still) {
        swayV += -sway * 0.035 - vel * 0.025;
        swayV *= 0.92;
        sway = Math.max(-34, Math.min(34, sway + swayV));
        const want = vel < -0.4 ? -Math.PI / 2 : Math.PI / 2;
        angle += (want - angle) * 0.1;
        gait += Math.min(Math.abs(vel), 40) * 0.08;
        moving += (Math.min(1, Math.abs(vel) / 5) - moving) * 0.15;
      }

      ctx.clearRect(0, 0, W, h);
      if (alpha > 0.01) {
        const x = W / 2 + sway;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "rgba(201,204,209,0.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(W / 2, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle + sway * 0.012);
        drawSpider(ctx, { gait, moving, scale: window.innerWidth < 640 ? 1.05 : 1.35 });
        ctx.restore();
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(frame);
    };

    size();
    y = 96;
    window.addEventListener("resize", size);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 -right-3 z-30 h-screen w-[90px] sm:right-0"
    />
  );
}
