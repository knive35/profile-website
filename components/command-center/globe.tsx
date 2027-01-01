"use client";

import { useEffect, useRef } from "react";
import landDots from "@/data/land-dots.json";
import { condensedFont, prefersStill, startStage } from "@/lib/stage";

const RAD = Math.PI / 180;
const TURN = Math.PI * 2;
const TILT = 0.3;
const HOME: [number, number] = [77.6 * RAD, 12.97 * RAD];

const land: [number, number][] = [];
for (let i = 0; i < landDots.length; i += 2) land.push([landDots[i] * RAD, landDots[i + 1] * RAD]);

/** A dotted globe that turns to Bangalore. Drag to spin it. */
export function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const goHome = useRef<() => void>();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const still = prefersStill();
    let rotation = HOME[0] + 2.6;
    let target: number | null = HOME[0];
    let speed = 0;
    let drag: { x: number; rotation: number } | null = null;
    const radiusOf = (width: number, height: number) => Math.min(width, height) * 0.44;

    /** Screen offset from the globe's centre, and how far the point faces the viewer. */
    const project = ([lon, lat]: [number, number], radius: number) => {
      const turned = lon - rotation;
      const x = Math.cos(lat) * Math.sin(turned);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(turned);
      return [x * radius, -(y * Math.cos(TILT) - z * Math.sin(TILT)) * radius, y * Math.sin(TILT) + z * Math.cos(TILT)];
    };

    const { stage, redraw, stop } = startStage(canvas, {
      draw: ({ ctx, width, height }, time, step) => {
        const cx = width / 2;
        const cy = height / 2;
        const radius = radiusOf(width, height);
        if (target !== null) rotation += (target - rotation) * (still ? 1 : 0.028 * step);
        else if (!drag) {
          rotation += speed * step;
          speed *= 0.95 ** step;
        }

        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "#2a1b66";
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, TURN);
        ctx.fill();

        ctx.fillStyle = "#5ff0e0";
        for (const point of land) {
          const [x, y, facing] = project(point, radius);
          if (facing <= 0) continue;
          const size = 1.2 + facing * 1.8;
          ctx.globalAlpha = 0.25 + facing * 0.75;
          ctx.fillRect(cx + x - size / 2, cy + y - size / 2, size, size);
        }
        ctx.globalAlpha = 1;

        const [hx, hy, facing] = project(HOME, radius);
        if (facing <= 0.1) return;
        const x = cx + hx;
        const y = cy + hy;
        ctx.strokeStyle = ctx.fillStyle = "#ffd23f";
        ctx.lineWidth = 2;
        for (const offset of still ? [0.4] : [0, 0.5]) {
          const pulse = (time / 1800 + offset) % 1;
          ctx.globalAlpha = 1 - pulse;
          ctx.beginPath();
          ctx.arc(x, y, 4 + pulse * 30, 0, TURN);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, TURN);
        ctx.fill();
        ctx.font = `700 20px ${condensedFont()}`;
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#1b1040";
        ctx.strokeText("Bangalore", x + 12, y - 10);
        ctx.fillText("Bangalore", x + 12, y - 10);
      },
    });

    goHome.current = () => {
      const turn = (((HOME[0] - rotation) % TURN) + TURN) % TURN;
      target = rotation + (turn > Math.PI ? turn - TURN : turn);
      canvas.scrollIntoView({ block: "center" });
      redraw();
    };

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, rotation };
      target = null;
      speed = 0;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const next = drag.rotation - (e.clientX - drag.x) / radiusOf(stage.width, stage.height);
      speed = next - rotation;
      rotation = next;
      redraw();
    };
    const up = () => {
      drag = null;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      stop();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="dark globe">
      <canvas ref={canvasRef} role="img" aria-label="Dotted globe with a beacon on Bangalore" />
      <button className="btn" onClick={() => goHome.current?.()}>
        Find Bangalore
      </button>
    </div>
  );
}
