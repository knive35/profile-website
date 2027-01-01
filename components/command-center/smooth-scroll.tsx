"use client";

import { useEffect } from "react";
import { prefersStill } from "@/lib/stage";

/** Eases mouse wheel scrolling and menu jumps on computers. Phones and tablets already glide, so they keep their own. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersStill() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let stopped = false;
    let stop = () => {};

    import("lenis").then(({ default: Lenis }) => {
      if (stopped) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });

      // The browser's own jump would fight a wheel scroll that is still settling, so Lenis makes the jump instead.
      const jump = (e: MouseEvent) => {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const hash = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href");
        const section = hash && document.getElementById(hash.slice(1));
        if (!section) return;
        e.preventDefault();
        history.pushState(null, "", hash);
        lenis.scrollTo(section, { duration: 1.2 });
        // Keyboard users carry on from the section, as with a normal jump.
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      };
      document.addEventListener("click", jump);

      stop = () => {
        document.removeEventListener("click", jump);
        lenis.destroy();
      };
    });

    return () => {
      stopped = true;
      stop();
    };
  }, []);

  return null;
}
