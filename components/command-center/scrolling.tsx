"use client";

import { useEffect } from "react";
import { jumpTo, setLenis } from "@/lib/jump";
import { prefersStill } from "@/lib/stage";

/** Opens sections with an animation when a menu link is used, and eases mouse wheel scrolling on computers. */
export function Scrolling() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const hash = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href");
      if (hash && jumpTo(hash.slice(1))) e.preventDefault();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    // Phones and tablets already glide, so they keep their own scrolling.
    if (prefersStill() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let stopped = false;
    let stop = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (stopped) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
      setLenis(lenis);
      stop = () => {
        setLenis(null);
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
