/** Canvas helpers: a canvas that only animates while it is on screen, and a cloud of dots that forms shapes. */

export interface Stage {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
}

interface StageOptions {
  /** `time` is in ms. `step` is 1 for a 60 fps frame and grows when frames are slower. */
  draw: (stage: Stage, time: number, step: number) => void;
  /** Called when the canvas gets a size, changes size, or the web fonts finish loading. */
  onResize?: (stage: Stage) => void;
  onFirstView?: () => void;
}

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** next/font gives fonts a generated name, so canvas text has to look it up. */
export const condensedFont = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--font-barlow-condensed").trim() || "sans-serif";

/** Runs `callback` once, when the element scrolls into view. Returns a cleanup function. */
export function onceInView(el: Element, callback: () => void, threshold = 0.3) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[entries.length - 1].isIntersecting) {
        io.disconnect();
        callback();
      }
    },
    { threshold }
  );
  io.observe(el);
  return () => io.disconnect();
}

export function startStage(canvas: HTMLCanvasElement, { draw, onResize, onFirstView }: StageOptions) {
  const stage: Stage = { ctx: canvas.getContext("2d")!, width: 0, height: 0 };
  const still = prefersStill();
  let frame = 0;
  let last = 0;
  let visible = false;
  let seen = false;
  let stopped = false;

  /** Draws one frame for people who prefer reduced motion; otherwise the loop draws it. */
  const redraw = () => {
    if (still && stage.width) draw(stage, 0, 1);
  };

  const loop = (time: number) => {
    const step = Math.min(2.5, (time - last) / 16.7) || 1;
    last = time;
    if (stage.width) draw(stage, time, step);
    frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    stage.width = canvas.clientWidth;
    stage.height = canvas.clientHeight;
    canvas.width = stage.width * ratio;
    canvas.height = stage.height * ratio;
    stage.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    onResize?.(stage);
    redraw();
  };

  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(
    (entries) => {
      const now = entries[entries.length - 1].isIntersecting;
      if (now && !seen) {
        seen = true;
        onFirstView?.();
      }
      if (now === visible) return;
      visible = now;
      cancelAnimationFrame(frame);
      if (visible && !still) frame = requestAnimationFrame(loop);
    },
    { threshold: 0.1 }
  );
  ro.observe(canvas);
  io.observe(canvas);
  document.fonts?.load(`700 40px ${condensedFont()}`).then(
    () => {
      if (!stopped && stage.width) resize();
    },
    () => {}
  );

  return {
    stage,
    redraw,
    stop() {
      stopped = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    },
  };
}

/** Draws a shape in black, with accents in red (see `accent`). Dots then settle on whatever was drawn. */
export type Sketch = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;

/** Ready-made dots as flat [x, y, colour index, ...] values, and the box to fit on the canvas. */
export interface DotPicture {
  points: number[];
  centre: [number, number];
  size: [number, number];
}

export type Shape = Sketch | DotPicture;

const COLOURS = ["#5ff0e0", "#8fa8ff", "#c58bff", "#ff7ac0", "#ffd23f", "#7cf08a"];
const ACCENT = 4;
const REACH = 70;

export const accent = (ctx: CanvasRenderingContext2D) => {
  ctx.fillStyle = ctx.strokeStyle = "#f00";
};

/** Centred text that shrinks to fit `maxWidth`. */
export function fitText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, maxWidth: number) {
  const font = condensedFont();
  ctx.font = `700 ${size}px ${font}`;
  const width = ctx.measureText(text).width;
  if (width > maxWidth) ctx.font = `700 ${(size * maxWidth) / width}px ${font}`;
  ctx.fillText(text, x, y);
}

interface DotOptions {
  onFirstView?: () => void;
  /** Painted under the dots. */
  behind?: (stage: Stage, step: number) => void;
}

export function startDots(canvas: HTMLCanvasElement, count: number, { onFirstView, behind }: DotOptions = {}) {
  const still = prefersStill();
  const dots = Array.from({ length: count }, () => ({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    toX: 0,
    toY: 0,
    colour: 0,
    size: Math.random() < 0.05 ? 3.6 : 1.9,
    pull: 0.008 + Math.random() * 0.014,
  }));
  const pointer = { x: -999, y: -999 };
  let shape: Shape | null = null;
  let scattered = false;

  const aim = (stage: Stage) => {
    const { width, height } = stage;
    if (!shape || !width) return;

    if (typeof shape !== "function") {
      const { points, centre, size } = shape;
      const total = points.length / 3;
      const scale = Math.min(width / size[0], height / size[1]);
      dots.forEach((dot, i) => {
        const at = (i < total ? i : Math.floor(Math.random() * total)) * 3;
        dot.toX = width / 2 + (points[at] - centre[0]) * scale + Math.random();
        dot.toY = height / 2 + (points[at + 1] - centre[1]) * scale + Math.random();
        dot.colour = points[at + 2];
      });
      return;
    }

    const sheet = document.createElement("canvas");
    sheet.width = Math.round(width);
    sheet.height = Math.round(height);
    const ctx = sheet.getContext("2d", { willReadFrequently: true })!;
    ctx.lineWidth = Math.max(7, height * 0.028);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    shape(ctx, sheet.width, sheet.height);

    const pixels = ctx.getImageData(0, 0, sheet.width, sheet.height).data;
    const inked: [number, number, boolean][] = [];
    for (let y = 0; y < sheet.height; y += 2) {
      for (let x = 0; x < sheet.width; x += 2) {
        const i = (y * sheet.width + x) * 4;
        if (pixels[i + 3] > 120) inked.push([x, y, pixels[i] > 120]);
      }
    }
    if (inked.length === 0) return;

    for (const dot of dots) {
      const stray = Math.random() < 0.06;
      const [x, y, isAccent] = inked[Math.floor(Math.random() * inked.length)];
      dot.toX = stray ? Math.random() * width : x + Math.random() * 2;
      dot.toY = stray ? Math.random() * height : y + Math.random() * 2;
      dot.colour = !stray && isAccent ? ACCENT : Math.min(3, Math.floor((dot.toX / width) * 4));
    }
  };

  const draw = (stage: Stage, _time: number, step: number) => {
    const { ctx, width, height } = stage;
    ctx.clearRect(0, 0, width, height);
    behind?.(stage, step);
    const drag = 0.86 ** step;
    for (const dot of dots) {
      if (still) {
        dot.x = dot.toX;
        dot.y = dot.toY;
        continue;
      }
      dot.vx += (dot.toX - dot.x) * dot.pull * step;
      dot.vy += (dot.toY - dot.y) * dot.pull * step;
      const dx = dot.x - pointer.x;
      const dy = dot.y - pointer.y;
      const distance = Math.hypot(dx, dy) + 0.1;
      if (distance < REACH) {
        const push = (1 - distance / REACH) * 2.4;
        dot.vx += (dx / distance) * push;
        dot.vy += (dy / distance) * push;
      }
      dot.vx *= drag;
      dot.vy *= drag;
      dot.x += dot.vx * step;
      dot.y += dot.vy * step;
    }
    COLOURS.forEach((colour, index) => {
      ctx.fillStyle = colour;
      for (const dot of dots) if (dot.colour === index) ctx.fillRect(dot.x, dot.y, dot.size, dot.size);
    });
  };

  const { stage, redraw, stop } = startStage(canvas, {
    draw,
    onFirstView,
    onResize: (s) => {
      if (!scattered && s.width) {
        scattered = true;
        for (const dot of dots) {
          dot.x = Math.random() * s.width;
          dot.y = Math.random() * s.height;
        }
      }
      aim(s);
    },
  });

  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = e.clientX - box.left;
    pointer.y = e.clientY - box.top;
  };
  const leave = () => {
    pointer.x = pointer.y = -999;
  };
  canvas.addEventListener("pointermove", move);
  for (const type of ["pointerleave", "pointerup", "pointercancel"]) canvas.addEventListener(type, leave);

  return {
    show(next: Shape) {
      shape = next;
      aim(stage);
      redraw();
    },
    stop() {
      stop();
      canvas.removeEventListener("pointermove", move);
      for (const type of ["pointerleave", "pointerup", "pointercancel"]) canvas.removeEventListener(type, leave);
    },
  };
}
