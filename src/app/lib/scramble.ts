"use client";

const GLYPHS = "!<>-_\\/[]{}=+*^?#$%&@01ABCDEFXZ";

type Options = { duration?: number; delay?: number };

/**
 * "Decrypts" an element's text: every character cycles through random glyphs,
 * then locks into place. Returns a cancel function.
 */
export function scramble(el: HTMLElement, finalText: string, { duration = 1.2, delay = 0 }: Options = {}) {
  const chars = [...finalText];
  const plan = chars.map(() => {
    const start = Math.random() * duration * 0.35;
    return { start, end: start + duration * (0.35 + Math.random() * 0.3) };
  });
  let raf = 0;
  let t0 = 0;

  const tick = (now: number) => {
    if (!t0) t0 = now;
    const t = (now - t0) / 1000 - delay;
    let done = true;
    const out = chars.map((c, i) => {
      if (c === " ") return " ";
      if (t >= plan[i].end) return c;
      done = false;
      if (t < plan[i].start) return t < 0 ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      return GLYPHS[(Math.random() * GLYPHS.length) | 0];
    });
    el.textContent = out.join("");
    if (!done) raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    el.textContent = finalText;
  };
}

/** Same effect, one element per character (keeps per-letter spans intact for other animations). */
export function scrambleChars(els: HTMLElement[], { duration = 1.2, delay = 0 }: Options = {}) {
  const finals = els.map((el) => el.dataset.ch ?? el.textContent ?? "");
  const plan = els.map(() => {
    const start = Math.random() * duration * 0.35;
    return { start, end: start + duration * (0.35 + Math.random() * 0.3) };
  });
  let raf = 0;
  let t0 = 0;
  const tick = (now: number) => {
    if (!t0) t0 = now;
    const t = (now - t0) / 1000 - delay;
    let done = true;
    els.forEach((el, i) => {
      const c = finals[i];
      if (c === " " || t >= plan[i].end) {
        if (el.textContent !== c) el.textContent = c;
        return;
      }
      done = false;
      el.textContent = t < 0 && t < plan[i].start ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    });
    if (!done) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    els.forEach((el, i) => (el.textContent = finals[i]));
  };
}
