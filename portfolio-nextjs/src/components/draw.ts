/** Ink outlines filled with the colours of a river at sunset. Everything on the page is drawn from these, no image files. */

export type Ctx = CanvasRenderingContext2D;
type Point = readonly [number, number];

export const INK = "#12382b";
export const WOOD = "#7a4a2b";
export const DARK_WOOD = "#53331f";
export const STRAW = "#e3b566";
export const CONCRETE = "#ece6da";
export const EARTH = "#8a6843";
export const LAMP = "#ffd062";
export const RED = "#cf4a35";
export const SEA = "#1b78a8";
export const DEEP_SEA = "#0c4a72";
export const GLINT = "#ffc766";
/** Far blocks, faded by the evening haze */
export const HAZE = ["#f3cbb4", "#e6bcb6", "#d3aebb"];
export const HAT = "#fbe3a6";
export const SHIRT = "#3b2a47";
const LEAVES = ["#1f6a3f", "#2f8248", "#4a9a4e"];
const CROWNS = ["#5da04c", "#3f8a48", "#2b7142"];
const GLASS = "#a9d3e6";
/** Painted walls and glass, in the order they turn up along the bank */
const WALLS = ["#f6e3c4", GLASS, "#efc3a4", "#fbf3e4", "#8fc0da", "#f3d58f"];
/** From the top of the sun to its foot */
const SUNSET = ["#ffd04a", "#ff8f38", "#ee4e30"];

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progress of `v` from `a` to `b`, eased at both ends. */
export const ease = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** The setting sun as a fill */
export function sunset(ctx: Ctx, y: number, radius: number) {
  const g = ctx.createLinearGradient(0, y - radius, 0, y + radius * 0.7);
  SUNSET.forEach((stop, i) => g.addColorStop(i / 2, stop));
  return g;
}

/** Evening light: white at the top of the page, warm where it meets the water, brightest around the sun. */
export function sky(ctx: Ctx, width: number, horizon: number, sunX: number, radius: number) {
  const g = ctx.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0.22, "#ffffff");
  g.addColorStop(0.68, "#fff0dc");
  g.addColorStop(1, "#ffc9a0");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, horizon);
  const glow = ctx.createRadialGradient(sunX, horizon, radius * 0.8, sunX, horizon, radius * 2.7);
  glow.addColorStop(0, "rgba(255, 196, 92, 0.75)");
  glow.addColorStop(1, "rgba(255, 214, 140, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, horizon);
}

/** The river, pale under the horizon and deep at your feet. */
export function sea(ctx: Ctx, width: number, horizon: number, height: number) {
  const g = ctx.createLinearGradient(0, horizon, 0, height);
  g.addColorStop(0, "#7cc4de");
  g.addColorStop(0.3, "#369bc6");
  g.addColorStop(1, "#14699a");
  ctx.fillStyle = g;
  ctx.fillRect(0, horizon, width, height - horizon);
}

/** Seeded, so the drawing is the same on every visit and every resize. */
export function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Share of the full canvas resolution in use. use-frame.ts lowers it on devices that can't keep up. */
export const detail = { level: 1 };
/** Beyond this many pixels a large sharp screen costs more than the eye gets back */
const MAX_PIXELS = 3.4e6;

/** Sizes a canvas to its box and returns a context in CSS pixels. */
export function fit(canvas: HTMLCanvasElement, width: number, height: number) {
  const full = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (width * height || 1)));
  const ratio = Math.max(Math.min(full, 0.8), full * detail.level);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

function trace(ctx: Ctx, points: readonly Point[]) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

function line(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, width: number) {
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

interface TowerOptions {
  /** Gap between floor lines */
  floor?: number;
  /** Share of windows with the light on */
  lit?: number;
  wall?: string;
}

/** A building: painted face, engraved shade closing up towards the right, floors, outline. */
export function tower(ctx: Ctx, r: () => number, points: readonly Point[], { floor = 7, lit = 0, wall }: TowerOptions = {}) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const width = right - left;

  ctx.save();
  trace(ctx, points);
  ctx.fillStyle = wall ?? WALLS[Math.abs(Math.round(left * 7)) % WALLS.length];
  ctx.fill();
  ctx.clip();
  const shade = ctx.createLinearGradient(left, 0, right, 0);
  shade.addColorStop(0.3, "rgba(38, 58, 104, 0)");
  shade.addColorStop(1, "rgba(38, 58, 104, 0.42)");
  ctx.fillStyle = shade;
  ctx.fillRect(left, top, width, bottom - top);
  ctx.strokeStyle = INK;
  ctx.globalAlpha = 0.3;
  for (let y = top + floor; y < bottom; y += floor) line(ctx, left, y, right, y + r() * 0.6, 0.6);
  ctx.globalAlpha = 0.45;
  // Shade: lines get closer and heavier towards the dark side
  for (let x = right, gap = 1.5; x > left + width * 0.3; x -= gap, gap *= 1.16) {
    const reach = top + r() * (bottom - top) * 0.12;
    line(ctx, x, reach, x, bottom, clamp(2.1 - gap * 0.2, 0.5, 1.5));
  }
  ctx.globalAlpha = 1;
  if (lit) {
    ctx.fillStyle = LAMP;
    for (let y = top + floor; y < bottom - floor; y += floor)
      for (let x = left + 3; x < right - 4; x += 6)
        if (r() < lit) ctx.fillRect(x, y + 1.4, 3.8, floor - 2.6);
  }
  ctx.restore();

  trace(ctx, points);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.lineJoin = "round";
  ctx.stroke();
}

/** Landmark 81: a bundle of square tubes that step up to a spire. */
export function landmark(ctx: Ctx, r: () => number, x: number, base: number, h: number, lit: number) {
  const w = h * 0.038;
  const tubes = [
    [-3, 0.42], [3, 0.36], [-2, 0.62], [2, 0.57], [-1, 0.79], [1, 0.72], [0, 0.89],
  ] as const;
  tubes.forEach(([slot, height]) => {
    const cx = x + slot * w * 1.02;
    tower(ctx, r, [[cx - w / 2 - 1, base], [cx - w / 2 - 1, base - h * height], [cx + w / 2 + 1, base - h * height], [cx + w / 2 + 1, base]], { floor: 5, lit, wall: slot % 2 ? "#8dbdd8" : GLASS });
  });
  ctx.fillStyle = INK;
  trace(ctx, [[x - w * 0.22, base - h * 0.89], [x, base - h], [x + w * 0.22, base - h * 0.89]]);
  ctx.fill();
}

/** Bitexco tower: a lotus petal with a helipad on its shoulder. */
export function bitexco(ctx: Ctx, r: () => number, x: number, base: number, h: number, lit: number) {
  const points: Point[] = [];
  const half = h * 0.12;
  const steps = 26;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    points.push([x - half * (0.78 + 0.34 * Math.sin(t * 2.4)) * Math.pow(1 - t, 0.34) - half * 0.1 * t, base - h * 0.95 * t]);
  }
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    points.push([x + half * (0.78 + 0.3 * Math.sin(t * 2.6)) * Math.pow(1 - t, 0.52), base - h * t]);
  }
  tower(ctx, r, points, { floor: 5, lit, wall: "#9fcfe2" });
  const padY = base - h * 0.71;
  ctx.fillStyle = CONCRETE;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(x + half * 1.14, padY, half * 0.62, half * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + half * 1.55, padY + half * 0.12);
  ctx.quadraticCurveTo(x + half * 1.1, padY + half * 0.3, x + half * 0.8, padY + half * 0.75);
  ctx.stroke();
}

/** Ba Son bridge: one leaning pylon and its fan of cables. */
export function bridge(ctx: Ctx, from: number, to: number, foot: number, deck: number, h: number) {
  const tip: Point = [foot - h * 0.3, deck - h];
  ctx.strokeStyle = INK;
  for (let i = 1; i <= 17; i++) {
    const at = [lerp(tip[0], foot, i / 34), lerp(tip[1], deck, i / 34)] as const;
    line(ctx, at[0], at[1], foot - (foot - from) * (0.16 + (i / 17) * 0.8), deck, 0.7);
    if (i < 10) line(ctx, at[0], at[1], foot + (to - foot) * (0.16 + (i / 9) * 0.7), deck, 0.7);
  }
  ctx.fillStyle = INK;
  trace(ctx, [[tip[0] - 1.5, tip[1]], [tip[0] + 2.5, tip[1] - 2], [foot + 7, deck + 16], [foot - 6, deck + 16]]);
  ctx.fill();
  ctx.fillStyle = CONCRETE;
  ctx.fillRect(from, deck, to - from, 6);
  line(ctx, from, deck, to, deck, 1.8);
  line(ctx, from, deck + 6, to, deck + 6, 1);
  for (let x = from + 30; x < to; x += 74) if (Math.abs(x - foot) > 24) line(ctx, x, deck + 6, x, deck + 17, 3);
}

/** The tree line along a bank: loose loops over a dark base. */
export function trees(ctx: Ctx, r: () => number, from: number, to: number, y: number, size: number) {
  ctx.strokeStyle = INK;
  for (let x = from; x < to; x += size * 0.34) {
    const h = size * (0.45 + r() * 0.75);
    ctx.fillStyle = CROWNS[Math.floor(r() * 3)];
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(x, y - h * 0.45, h * 0.42, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = "#1f5c39";
  ctx.fillRect(from, y - size * 0.2, to - from, size * 0.24);
}

/** One nipa palm frond, the plant that lines the river outside the city. */
export function frond(ctx: Ctx, r: () => number, x: number, y: number, length: number, angle: number, bend: number, colour = LEAVES[0]) {
  ctx.fillStyle = colour;
  ctx.strokeStyle = colour;
  const steps = Math.round(clamp(length / 7, 12, 44));
  let [px, py, a] = [x, y, angle];
  ctx.lineWidth = Math.max(0.8, length * 0.009);
  ctx.beginPath();
  ctx.moveTo(px, py);
  const spine: [number, number, number][] = [];
  for (let i = 0; i < steps; i++) {
    a += bend / steps;
    px += (Math.cos(a) * length) / steps;
    py += (Math.sin(a) * length) / steps;
    ctx.lineTo(px, py);
    spine.push([px, py, a]);
  }
  ctx.stroke();
  spine.forEach(([sx, sy, sa], i) => {
    const t = i / steps;
    if (t < 0.12) return;
    const leaf = length * 0.27 * Math.pow(Math.sin(Math.PI * (0.12 + t * 0.86)), 0.7) * (0.8 + r() * 0.35);
    for (const side of [-1, 1]) {
      const la = sa + side * (0.95 - t * 0.5) + (r() - 0.5) * 0.12;
      const tx = sx + Math.cos(la) * leaf;
      const ty = sy + Math.sin(la) * leaf + leaf * 0.16;
      const w = Math.max(0.7, length * 0.011);
      ctx.beginPath();
      ctx.moveTo(sx - Math.sin(la) * w, sy + Math.cos(la) * w);
      ctx.quadraticCurveTo(lerp(sx, tx, 0.5) - Math.sin(la) * w, lerp(sy, ty, 0.42), tx, ty);
      ctx.quadraticCurveTo(lerp(sx, tx, 0.5) + Math.sin(la) * w, lerp(sy, ty, 0.42), sx + Math.sin(la) * w, sy - Math.cos(la) * w);
      ctx.fill();
    }
  });
}

/** A clump of fronds growing from one root. */
export function palm(ctx: Ctx, r: () => number, x: number, y: number, size: number, lean = 0) {
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const angle = -Math.PI / 2 + (t - 0.5) * 2 + lean;
    frond(ctx, r, x + (t - 0.5) * size * 0.2, y, size * (0.72 + r() * 0.42), angle, (t - 0.5) * 1.5 + lean * 0.8, LEAVES[(i * 2) % 3]);
  }
}

/** The sampan, facing right, about 130 units wide with its waterline at 0. Shared with the SVG version. */
export const BOAT = {
  hull: "M-64 -7C-40 5 36 5 66 -13C54 6 34 14 0 14C-36 14 -54 6 -64 -7Z",
  roof: "M-34 0C-34 -23 6 -24 8 0Z",
  ribs: "M-25 -1C-25 -16 -20 -18 -18 -18M-13 -1V-19M-1 -1C-1 -15 -4 -18 -6 -18",
  body: "M27 -2L26 -21C26 -28 38 -28 38 -21L40 -2Z",
  hat: "M18 -26L32 -39L47 -26C38 -23 27 -23 18 -26Z",
  oar: "M24 -19L38 -13L64 20",
} as const;

const paths = new Map<string, Path2D>();
const path = (d: string) => {
  let p = paths.get(d);
  if (!p) paths.set(d, (p = new Path2D(d)));
  return p;
};

export function boat(ctx: Ctx, x: number, y: number, scale: number, tilt: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(scale, scale);
  ctx.strokeStyle = INK;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 2;
  const fill = (d: string, colour: string) => {
    const p = path(d);
    ctx.fillStyle = colour;
    ctx.fill(p);
    ctx.stroke(p);
  };
  fill(BOAT.roof, STRAW);
  ctx.stroke(path(BOAT.ribs));
  fill(BOAT.body, SHIRT);
  fill(BOAT.hat, HAT);
  ctx.stroke(path(BOAT.oar));
  fill(BOAT.hull, WOOD);
  ctx.restore();
}
