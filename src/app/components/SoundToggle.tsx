"use client";

import { useEffect, useState } from "react";
import { blip, onSoundChange, setSound } from "../lib/sound";

/** Sound on/off with little equaliser bars. Also adds hover ticks to links and buttons. */
export default function SoundToggle({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const off = onSoundChange(setOn);
    const over = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest("a, button");
      const from = (e.relatedTarget as Element | null)?.closest?.("a, button");
      if (t && t !== from) blip(0.9 + Math.random() * 0.25);
    };
    document.addEventListener("pointerover", over);
    return () => {
      off();
      document.removeEventListener("pointerover", over);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => setSound(!on)}
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      title={on ? "Sound on" : "Sound off"}
      className={`flex h-11 items-center justify-center gap-2 rounded-full text-sm text-silver transition-colors hover:text-foreground ${
        compact ? "w-11" : "px-4"
      } ${className || "border border-white/15 bg-background/60 backdrop-blur-md"}`}
    >
      <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`block w-[3px] rounded-full ${on ? "bg-red" : "bg-silver/60"}`}
            style={
              on
                ? { height: "100%", animation: `eq 0.9s ${i * 0.15}s ease-in-out infinite alternate` }
                : { height: ["45%", "85%", "60%", "35%"][i] }
            }
          />
        ))}
      </span>
      {!compact && <span className="hidden sm:inline">{on ? "Sound on" : "Sound off"}</span>}
    </button>
  );
}
