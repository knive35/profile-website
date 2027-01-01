"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { prefersStill } from "@/lib/stage";
import { THEME_KEY } from "@/lib/theme";

type TransitionDocument = Document & { startViewTransition?: (update: () => void) => { ready: Promise<void> } };

export function ThemeToggle() {
  const [night, setNight] = useState(false);

  useEffect(() => setNight(document.documentElement.classList.contains("night")), []);

  const toggle = async (button: HTMLButtonElement) => {
    const apply = () => {
      const next = !night;
      document.documentElement.classList.toggle("night", next);
      flushSync(() => setNight(next));
      try {
        localStorage.setItem(THEME_KEY, next ? "1" : "0");
      } catch {
        // Storage can be blocked. The switch still works for this visit.
      }
    };

    const doc = document as TransitionDocument;
    if (prefersStill() || !doc.startViewTransition) return apply();

    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    try {
      await doc.startViewTransition(apply).ready;
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
      );
    } catch {
      // The browser skipped the animation. The colours have still changed.
    }
  };

  return (
    <button className="theme-toggle" aria-pressed={night} onClick={(e) => toggle(e.currentTarget)}>
      <span>{night ? "Day mode" : "Night mode"}</span>
    </button>
  );
}
