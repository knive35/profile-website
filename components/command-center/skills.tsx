"use client";

import { useEffect, useRef, useState } from "react";
import { profileData } from "@/data/profile";
import { prefersStill, startStage } from "@/lib/stage";

const TURN = Math.PI * 2;
const SWEEP_MS = 3800;
const INNER = 25;
const OUTER = 39;

const allSkills = profileData.skillGroups.flatMap((group) => group.skills);
const blips = profileData.radar.map((blip) => {
  const skill = allSkills.find((s) => s.name === blip.skill)!;
  const angle = (blip.angle / 360) * TURN;
  const distance = skill.level === "Advanced" ? INNER : OUTER;
  return {
    ...skill,
    label: blip.label,
    angle,
    left: `${(50 + Math.cos(angle) * distance).toFixed(2)}%`,
    top: `${(50 + Math.sin(angle) * distance).toFixed(2)}%`,
  };
});

export function Skills() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState(0);
  const current = blips[selected];

  useEffect(() => {
    const still = prefersStill();
    const { stop } = startStage(canvasRef.current!, {
      draw: ({ ctx, width, height }, time) => {
        const c = width / 2;
        const sweep = still ? -1 : ((time / SWEEP_MS) * TURN) % TURN;
        ctx.clearRect(0, 0, width, height);

        ctx.strokeStyle = "#5a44b8";
        ctx.lineWidth = 1;
        for (const ring of [0.25, 0.5, 0.78, 0.98]) {
          ctx.beginPath();
          ctx.arc(c, c, c * ring, 0, TURN);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(c, 0);
        ctx.lineTo(c, height);
        ctx.moveTo(0, c);
        ctx.lineTo(width, c);
        ctx.stroke();

        for (let i = 0; i < 34; i++) {
          ctx.fillStyle = `rgba(95, 240, 224, ${0.2 * (1 - i / 34) ** 2})`;
          ctx.beginPath();
          ctx.moveTo(c, c);
          ctx.arc(c, c, c, sweep - (i + 1) * 0.035, sweep - i * 0.035);
          ctx.fill();
        }
        ctx.strokeStyle = "#5ff0e0";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c, c);
        ctx.lineTo(c + Math.cos(sweep) * c, c + Math.sin(sweep) * c);
        ctx.stroke();

        // A skill lights up as the sweep passes, then fades until the next turn.
        if (still) return;
        blips.forEach((blip, i) => {
          const since = (((sweep - blip.angle) % TURN) + TURN) % TURN;
          const button = buttonsRef.current[i];
          if (button) button.style.opacity = String(Math.max(0.68, 1 - since / 5));
        });
      },
    });
    return stop;
  }, []);

  return (
    <section id="skills" className="band">
      <h2>Skills</h2>
      <p className="lead">The closer to the centre, the stronger the skill. Tap one to see where I’ve used it.</p>
      <div className="two">
        <div>
          <div className="skill-card" aria-live="polite">
            <h3>{current.label}</h3>
            <p>
              <b>{current.level}</b>
              <br />
              {current.used}
            </p>
          </div>
          <div className="skill-groups">
            {profileData.skillGroups.map((group) => (
              <div key={group.name}>
                <b>{group.name}</b>
                <span>{group.skills.map((s) => s.name).join(", ")}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="dark radar">
          <canvas ref={canvasRef} aria-hidden="true" />
          {blips.map((blip, i) => (
            <button
              key={blip.label}
              ref={(el) => {
                buttonsRef.current[i] = el;
              }}
              aria-pressed={i === selected}
              style={{ left: blip.left, top: blip.top }}
              onClick={() => setSelected(i)}
            >
              {blip.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
