"use client";

import { useEffect, useRef, useState } from "react";
import { profileData } from "@/data/profile";
import { onceInView, prefersStill } from "@/lib/stage";

const COUNT_MS = 900;

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (prefersStill()) return;
    let frame = 0;
    const cleanup = onceInView(ref.current!, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / COUNT_MS));
        setProgress(p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cleanup();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="about" className="band">
      <h2>About</h2>
      <div className="two two-top">
        <div>
          {profileData.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="facts">
          {profileData.statusRows
            .filter((row) => row.k !== "Experience" && row.k !== "Status")
            .map((row) => (
              <div key={row.k}>
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
        </dl>
      </div>
      <div ref={ref} className="counters">
        {profileData.counters.map((c) => (
          <div key={c.label}>
            <b>
              {Math.round(c.target * progress)}
              {c.suffix}
            </b>
            {c.label}
          </div>
        ))}
      </div>
    </section>
  );
}
