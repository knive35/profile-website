"use client";

import { useEffect, useRef, useState } from "react";
import { profileData } from "@/data/profile";
import { onceInView, prefersStill } from "@/lib/stage";

const CELLS = 16;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const projects = profileData.projects;

/** A row of letters that flip like an old airport board. Change `run` to flip them again. */
function FlapText({ text, run }: { text: string; run: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (run === 0 || prefersStill()) return;
    const cells = [...ref.current!.children] as HTMLElement[];
    const timers = cells.map((cell, i) => {
      const final = text[i] ?? " ";
      let left = 4 + (i % 3) + Math.floor(Math.random() * 4);
      const timer = window.setInterval(() => {
        cell.textContent = left > 0 ? LETTERS[Math.floor(Math.random() * LETTERS.length)] : final;
        cell.animate([{ transform: "perspective(200px) rotateX(-85deg)" }, { transform: "none" }], { duration: 70 });
        if (left-- <= 0) clearInterval(timer);
      }, 75);
      return timer;
    });
    return () => {
      timers.forEach(clearInterval);
      cells.forEach((cell, i) => (cell.textContent = text[i] ?? " "));
    };
  }, [run, text]);

  return (
    <span ref={ref} className="flaps" aria-hidden="true">
      {Array.from({ length: CELLS }, (_, i) => (
        <span key={i}>{text[i] ?? " "}</span>
      ))}
    </span>
  );
}

export function Projects() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [runs, setRuns] = useState(() => projects.map(() => 0));
  const project = projects[active];

  const flip = (index: number) => setRuns((now) => now.map((n, i) => (i === index ? n + 1 : n)));

  useEffect(() => {
    const timers: number[] = [];
    const cleanup = onceInView(boardRef.current!, () => {
      projects.forEach((_, i) => timers.push(window.setTimeout(() => flip(i), i * 220)));
    });
    return () => {
      cleanup();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section id="projects" className="band">
      <h2>Featured projects</h2>
      <p className="lead">Tap a project to print its boarding pass.</p>
      <div ref={boardRef} className="dark board">
        {projects.map((p, i) => (
          <button
            key={p.id}
            aria-label={p.title}
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              flip(i);
            }}
          >
            <FlapText text={p.boardName} run={runs[i]} />
            <span className="gate">{p.gate}</span>
          </button>
        ))}
      </div>
      <div className="printer" />
      <div className="printout" aria-live="polite">
        <article key={project.id} className="pass">
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <dl>
              {project.detail
                .filter((d) => d.k !== "Overview")
                .map((d) => (
                  <div key={d.k}>
                    <dt>{d.k}</dt>
                    <dd>{d.v}</dd>
                  </div>
                ))}
            </dl>
          </div>
          <dl>
            <div>
              <dt>Passenger</dt>
              <dd>You</dd>
            </div>
            <div>
              <dt>Gate</dt>
              <dd>{project.gate}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{project.techLine.split(" · ").join(", ")}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
