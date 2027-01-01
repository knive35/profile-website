"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profileData } from "@/data/profile";
import { onceInView, prefersStill } from "@/lib/stage";

const PATH = "M70 195C160 60 260 60 350 150S540 210 640 120S830 30 930 70";
const stops = profileData.career;

/** A plane flies along the career path to whichever stop is picked. */
export function Career() {
  const routeRef = useRef<SVGPathElement>(null);
  const flownRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGPathElement>(null);
  const stopsRef = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const frame = useRef(0);
  const [selected, setSelected] = useState(stops.length - 1);
  const [markers, setMarkers] = useState<{ x: number; y: number }[]>([]);

  const place = useCallback((at: number) => {
    const route = routeRef.current!;
    const length = route.getTotalLength();
    const here = route.getPointAtLength(length * at);
    const before = route.getPointAtLength(Math.max(0, length * at - 2));
    const after = route.getPointAtLength(Math.min(length, length * at + 2));
    const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;
    position.current = at;
    planeRef.current!.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${angle}) scale(1.5)`);
    flownRef.current!.style.strokeDasharray = String(length);
    flownRef.current!.style.strokeDashoffset = String(length * (1 - at));
  }, []);

  const flyTo = useCallback(
    (index: number) => {
      setSelected(index);
      cancelAnimationFrame(frame.current);
      const from = position.current;
      const to = stops[index].at;
      if (prefersStill()) return place(to);
      const start = performance.now();
      const duration = 500 + Math.abs(to - from) * 2200;
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / duration));
        const eased = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
        place(from + (to - from) * eased);
        if (p < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [place]
  );

  useEffect(() => {
    const route = routeRef.current!;
    setMarkers(
      stops.map((stop) => {
        const { x, y } = route.getPointAtLength(route.getTotalLength() * stop.at);
        return { x, y };
      })
    );
    place(0);
    const cleanup = onceInView(stopsRef.current!, () => flyTo(stops.length - 1));
    return () => {
      cleanup();
      cancelAnimationFrame(frame.current);
    };
  }, [flyTo, place]);

  return (
    <section id="career" className="band">
      <h2>Career</h2>
      <p className="lead">From IIT Guwahati to leading a team at Infosys. Tap a stop to fly there.</p>
      <div className="dark route">
        <svg viewBox="0 0 1000 250" aria-hidden="true">
          <path ref={routeRef} d={PATH} fill="none" stroke="#7a63d6" strokeWidth="3" strokeDasharray="4 9" />
          <path ref={flownRef} d={PATH} fill="none" stroke="#ffd23f" strokeWidth="4" />
          {markers.map((m) => (
            <circle key={m.x} cx={m.x} cy={m.y} r="9" fill="#1b1040" stroke="#ffd23f" strokeWidth="4" />
          ))}
          <path ref={planeRef} d="M20 0L-12 -14L-6 0L-12 14Z" fill="#fff" />
        </svg>
        <div ref={stopsRef} className="route-stops">
          {stops.map((stop, i) => (
            <button key={stop.title} aria-pressed={i === selected} onClick={() => flyTo(i)}>
              {stop.when}
              <b>{stop.title}</b>
            </button>
          ))}
        </div>
        <p className="route-log" aria-live="polite">
          <b>{stops[selected].title}</b>
          <br />
          {stops[selected].text}
        </p>
      </div>
      <ul className="achievements">
        {profileData.experience
          .flatMap((role) => role.achievements)
          .map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
      </ul>
    </section>
  );
}
