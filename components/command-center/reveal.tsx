"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onceInView } from "@/lib/stage";

/** Adds the `seen` class when its content scrolls into view, which starts the CSS animations inside. */
export function Reveal({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    return onceInView(el, () => el.classList.add("seen"), 0.2);
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
