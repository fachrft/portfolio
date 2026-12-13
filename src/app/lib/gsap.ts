"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Runs only when the visitor has not asked for reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Fired by the preloader when it has slid away. */
export const READY_EVENT = "portfolio:ready";

type ReadyWindow = Window & { __portfolioReady?: boolean };

export function markReady() {
  (window as ReadyWindow).__portfolioReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

/** Calls cb once the preloader is done (right away if it already is). Returns a cleanup. */
export function onReady(cb: () => void) {
  if ((window as ReadyWindow).__portfolioReady) {
    cb();
    return () => {};
  }
  window.addEventListener(READY_EVENT, cb, { once: true });
  return () => window.removeEventListener(READY_EVENT, cb);
}

export { gsap, ScrollTrigger };
