"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersStill, startDots } from "@/lib/stage";
import { commands, fallingNumbers } from "./console-shapes";

/** Dots that regroup into the answer to each command, with the reply typed out below. */
export function DotConsole() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<ReturnType<typeof startDots> | null>(null);
  const activeRef = useRef(0);
  const usedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(commands[0].reply.length);

  const run = useCallback((index: number) => {
    activeRef.current = index;
    setActive(index);
    setTyped(prefersStill() ? commands[index].reply.length : 0);
    dotsRef.current?.show(commands[index].shape);
  }, []);

  useEffect(() => {
    const still = prefersStill();
    const timers: number[] = [];
    const dots = startDots(canvasRef.current!, window.innerWidth < 860 ? 4200 : 7000, {
      behind: fallingNumbers(() => activeRef.current === 0, still),
    });
    dotsRef.current = dots;
    run(0);
    // Until someone taps a command, show once that the hacker turns into a name.
    if (!still) {
      for (const [delay, index] of [[6500, 1], [11500, 0]]) {
        timers.push(window.setTimeout(() => !usedRef.current && run(index), delay));
      }
    }
    return () => {
      timers.forEach(clearTimeout);
      dots.stop();
      dotsRef.current = null;
    };
  }, [run]);

  const { name, reply } = commands[active];
  useEffect(() => {
    if (typed >= reply.length) return;
    const timer = window.setTimeout(() => setTyped(typed + 2), 22);
    return () => clearTimeout(timer);
  }, [typed, reply]);

  return (
    <div className="dark console">
      <canvas ref={canvasRef} role="img" aria-label={`Dots drawing the answer to ${name}`} />
      <div className="console-reply">
        <b>&gt; {name}</b>
        <br />
        <span aria-hidden="true">{reply.slice(0, typed)}</span>
        <span className="sr-only" aria-live="polite">
          {reply}
        </span>
      </div>
      <div className="console-keys">
        {commands.map((command, i) => (
          <button
            key={command.name}
            aria-pressed={i === active}
            onClick={() => {
              usedRef.current = true;
              run(i);
            }}
          >
            {command.name}
          </button>
        ))}
      </div>
    </div>
  );
}
