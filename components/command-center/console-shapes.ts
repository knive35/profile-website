import { accent, fitText, type DotPicture, type Shape, type Stage } from "@/lib/stage";
import hackerDots from "@/data/hacker-dots.json";

// Traced from a CC0 photo: https://commons.wikimedia.org/wiki/File:Hacker-3342696_640.jpg
const hacker: DotPicture = { points: hackerDots, centre: [405, 310], size: [570, 430] };

// Outline of the same figure, used to hide the falling numbers behind it.
const OUTLINE = [
  415, 104, 375, 126, 346, 165, 340, 205, 350, 258, 288, 277, 264, 320, 241, 375, 228, 430, 232, 474, 283, 474, 283, 508,
  507, 508, 507, 474, 579, 474, 584, 430, 574, 375, 554, 320, 534, 282, 484, 258, 482, 215, 479, 175, 459, 126,
];

export interface Command {
  name: string;
  reply: string;
  shape: Shape;
}

export const commands: Command[] = [
  { name: "whoami", reply: "Someone who builds full stack platforms. Tap reveal to see who.", shape: hacker },
  {
    name: "reveal",
    reply: "Kamesh Burde, Senior Software Engineer, Full Stack & Cloud.",
    shape: (ctx, w, h) => {
      fitText(ctx, "KAMESH", w / 2, h * 0.45, h * 0.5, w * 0.86);
      accent(ctx);
      ctx.fillRect(w * 0.3, h * 0.76, w * 0.4, 5);
    },
  },
  {
    name: "experience",
    reply: "7+ years building enterprise platforms at Infosys.",
    shape: (ctx, w, h) => {
      fitText(ctx, "7+", w / 2, h * 0.42, h * 0.66, w * 0.8);
      accent(ctx);
      fitText(ctx, "YEARS", w / 2, h * 0.83, h * 0.2, w * 0.6);
    },
  },
  {
    name: "team",
    reply: "Leads a team of 10 engineers, with code reviews and mentoring.",
    shape: (ctx, w, h) => {
      const size = Math.min(w / 6.2, h / 2.5);
      for (let i = 0; i < 10; i++) {
        const x = w / 2 + ((i % 5) - 2) * size * 1.12;
        const y = h * (i < 5 ? 0.28 : 0.74);
        if (i === 2) accent(ctx);
        else ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.arc(x, y - size * 0.24, size * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y + size * 0.38, size * 0.33, Math.PI, 0);
        ctx.fill();
      }
    },
  },
  {
    name: "stack",
    reply: "React, Next.js and Angular in front. Java, Spring Boot and Node.js behind. AWS underneath.",
    shape: (ctx, w, h) => {
      const size = Math.min(w / 3.4, h / 2.3);
      for (let layer = 0; layer < 3; layer++) {
        const y = h * 0.34 + layer * size * 0.42;
        if (layer === 0) accent(ctx);
        else ctx.strokeStyle = "#000";
        ctx.beginPath();
        ctx.moveTo(w / 2 + size * 0.9, y);
        ctx.lineTo(w / 2, y + size * 0.42);
        ctx.lineTo(w / 2 - size * 0.9, y);
        if (layer === 0) {
          ctx.lineTo(w / 2, y - size * 0.42);
          ctx.closePath();
        }
        ctx.stroke();
      }
    },
  },
  {
    name: "hire kamesh",
    reply: "Status: open to opportunities. Next step: say hello.",
    shape: (ctx, w, h) => {
      fitText(ctx, "HELLO", w / 2, h * 0.43, h * 0.5, w * 0.8);
      accent(ctx);
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.62, Math.min(w, h) * 0.24, 0.5, Math.PI - 0.5);
      ctx.stroke();
    },
  },
];

/** Columns of 0s and 1s that fall behind the hacker and fade away when another shape shows. */
export function fallingNumbers(isShown: () => boolean, still: boolean) {
  const columns = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.0015 + Math.random() * 0.004,
    length: 3 + Math.floor(Math.random() * 6),
  }));
  let alpha = 0;

  return ({ ctx, width, height }: Stage, step: number) => {
    alpha += ((isShown() ? 1 : 0) - alpha) * (still ? 1 : 0.05);
    if (alpha < 0.02) return;

    ctx.font = "600 14px ui-monospace, Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    for (const column of columns) {
      if (!still) column.y += column.speed * step;
      if (column.y > 1.3) {
        column.y = -0.1;
        column.x = Math.random();
      }
      for (let i = 0; i < column.length; i++) {
        ctx.fillStyle = `rgba(124, 240, 138, ${alpha * 0.42 * (1 - i / column.length)})`;
        const digit = (column.length * 7 + i * 3 + Math.abs(Math.floor(column.y * 18))) % 2;
        ctx.fillText(String(digit), column.x * width, column.y * height - i * 16);
      }
    }

    const scale = Math.min(width / hacker.size[0], height / hacker.size[1]);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = getComputedStyle(ctx.canvas.parentElement!).backgroundColor;
    ctx.beginPath();
    for (let i = 0; i < OUTLINE.length; i += 2) {
      ctx.lineTo(
        width / 2 + (OUTLINE[i] - hacker.centre[0]) * scale,
        height / 2 + (OUTLINE[i + 1] - hacker.centre[1]) * scale
      );
    }
    ctx.fill();
    ctx.globalAlpha = 1;
  };
}
