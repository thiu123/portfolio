/** What the boat passes on the way. Each one is drawn once, standing on y = 0 around x = 0. */
import { CONCRETE, DARK_WOOD, EARTH, HAT, INK, LAMP, RED, SHIRT, STRAW, WOOD, type Ctx, bitexco, landmark, lerp, palm, random, tower, trees } from "./draw";

export interface Sprite {
  /** The drawing at full size, half and a quarter. Shrinking one large picture too far makes thin lines flicker */
  levels: HTMLCanvasElement[];
  /** Pixels per unit at full size */
  density: number;
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Paints on a sheet that reaches `left`/`right`/`up`/`down` from the origin, sharp up to `density` times its size. */
export function sprite(left: number, right: number, up: number, down: number, density: number, paint: (c: Ctx) => void): Sprite {
  const [width, height] = [left + right, up + down];
  // Large drawings are what a graphics card is slowest to take in
  density = Math.min(density, Math.sqrt(4e6 / (width * height)), 4096 / width);
  const image = document.createElement("canvas");
  image.width = Math.ceil(width * density);
  image.height = Math.ceil(height * density);
  const c = image.getContext("2d")!;
  c.setTransform(density, 0, 0, density, left * density, up * density);
  c.lineJoin = "round";
  c.lineCap = "round";
  paint(c);
  const levels = [image];
  for (let i = 1; i < 3; i++) {
    const from = levels[i - 1];
    const half = document.createElement("canvas");
    half.width = Math.ceil(from.width / 2);
    half.height = Math.ceil(from.height / 2);
    half.getContext("2d")!.drawImage(from, 0, 0, half.width, half.height);
    levels.push(half);
  }
  return { levels, density, left: -left, top: -up, width, height };
}

const box = (c: Ctx, x: number, y: number, w: number, h: number, fill: string) => {
  c.fillStyle = fill;
  c.strokeStyle = INK;
  c.lineWidth = 2;
  c.beginPath();
  c.rect(x, y, w, h);
  c.fill();
  c.stroke();
};

/** The mud bank a landmark stands on, with its broken reflection */
function shore(c: Ctx, r: () => number, half: number) {
  c.fillStyle = "rgba(9, 58, 92, 0.4)";
  c.beginPath();
  c.ellipse(0, 10, half * 1.06, 22, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = EARTH;
  c.beginPath();
  c.moveTo(-half, 2);
  for (let x = -half; x <= half; x += half / 14) c.lineTo(x, -5 - r() * 9 * Math.sqrt(1 - Math.pow(x / half, 2)));
  c.lineTo(half, 2);
  c.quadraticCurveTo(half * 0.5, 13, 0, 11);
  c.quadraticCurveTo(-half * 0.6, 14, -half, 2);
  c.fill();
  c.strokeStyle = "rgba(9, 58, 92, 0.75)";
  for (let i = 0; i < 22; i++) {
    const y = 14 + r() * 26;
    const reach = half * (1 - y / 60);
    const x = (r() * 2 - 1) * reach;
    c.lineWidth = 1 + r() * 1.6;
    c.beginPath();
    c.moveTo(x - 10 - r() * 26, y);
    c.lineTo(x + 10 + r() * 26, y + r());
    c.stroke();
  }
}

/** Study: books piled up like a district, with a few lights on */
export const books = (density: number) =>
  sprite(230, 230, 430, 50, density, (c) => {
    const r = random(12);
    palm(c, r, 168, 0, 130, 0.3);
    palm(c, r, -176, 0, 105, -0.3);
    shore(c, r, 200);
    let y = -6;
    [[300, 46, 0], [262, 34, 14], [282, 52, -12], [226, 36, 8]].forEach(([w, h, shift], n) => {
      y -= h;
      const x = shift - w / 2;
      box(c, x, y, w, h, [RED, "#1f4f80", "#e5a93c", "#3d8a5a"][n]);
      // Page edges on one side, a bound spine on the other
      c.fillStyle = "#fff6e3";
      c.fillRect(x + w - 58, y + 5, 60, h - 10);
      c.lineWidth = 0.8;
      for (let at = y + 7; at < y + h - 5; at += 3.4) {
        c.beginPath();
        c.moveTo(x + w - 58, at);
        c.lineTo(x + w - 2 - r() * 5, at);
        c.stroke();
      }
      c.fillStyle = n === 1 ? STRAW : INK;
      c.fillRect(x + 22, y, 4, h);
      c.fillRect(x + 31, y, 2, h);
      if (n !== 1) for (let s = x + 1, gap = 2; s < x + 20; s += gap, gap *= 1.2) c.fillRect(s, y, 1, h);
    });
    c.fillStyle = "#ff8f38";
    c.beginPath();
    c.moveTo(52, -90);
    c.lineTo(76, -90);
    c.lineTo(76, -34);
    c.lineTo(64, -46);
    c.lineTo(52, -34);
    c.fill();
    const top = y;
    [[-96, 40, 150], [-54, 30, 188], [-22, 48, 132], [28, 34, 168]].forEach(([x, w, h]) => {
      tower(c, r, [[x, top], [x, top - h], [x + w, top - h], [x + w, top]], { floor: 11, lit: 0.22 });
      box(c, x, top - h + 16, w, 9, STRAW);
    });
    c.save();
    c.translate(66, top);
    c.rotate(0.27);
    tower(c, r, [[0, 0], [0, -150], [30, -150], [30, 0]], { floor: 11, lit: 0.16 });
    c.restore();
  });

/** First job: a house on stilts with two lit windows, one for each product */
export const stiltHouse = (density: number) =>
  sprite(250, 250, 400, 50, density, (c) => {
    const r = random(24);
    palm(c, r, -178, 4, 215, -0.18);
    palm(c, r, 196, 4, 130, 0.25);
    shore(c, r, 214);
    c.strokeStyle = DARK_WOOD;
    for (const x of [-128, -78, -26, 26, 78, 128]) {
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(x, -84);
      c.lineTo(x + r() * 4 - 2, 6);
      c.stroke();
    }
    c.lineWidth = 2;
    for (let x = -128; x < 120; x += 52) {
      c.beginPath();
      c.moveTo(x, -76);
      c.lineTo(x + 52, -16);
      c.stroke();
    }
    box(c, -158, -92, 316, 11, WOOD);
    box(c, -122, -196, 244, 104, "#bd8350");
    c.lineWidth = 0.9;
    for (let x = -120, gap = 9; x < 120; x += gap, gap = Math.max(2.2, gap * 0.965)) {
      c.beginPath();
      c.moveTo(x, -195);
      c.lineTo(x, -93);
      c.stroke();
    }
    for (const x of [-96, 40]) {
      box(c, x, -174, 56, 52, LAMP);
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(x + 28, -174);
      c.lineTo(x + 28, -122);
      c.moveTo(x, -148);
      c.lineTo(x + 56, -148);
      c.stroke();
    }
    box(c, -22, -170, 42, 77, DARK_WOOD);
    // Thatched roof, one stroke at a time
    c.fillStyle = STRAW;
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(-158, -188);
    c.lineTo(-92, -290);
    c.lineTo(96, -290);
    c.lineTo(160, -188);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = "#8a5f2c";
    for (let i = 0; i < 210; i++) {
      const t = r();
      const v = r() * 0.72;
      const x = (at: number) => lerp(lerp(-92, 96, t), lerp(-158, 160, t), at);
      c.lineWidth = 0.8 + t * 1.5;
      c.beginPath();
      c.moveTo(x(v), lerp(-290, -188, v));
      c.lineTo(x(v + 0.28), lerp(-290, -186, v + 0.28));
      c.stroke();
    }
    box(c, -98, -297, 200, 9, WOOD);
    c.lineWidth = 2;
    for (const x of [-142, 144]) {
      c.beginPath();
      c.moveTo(x, -188);
      c.lineTo(x, -164);
      c.stroke();
      c.fillStyle = RED;
      c.beginPath();
      c.ellipse(x, -152, 10, 13, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }
  });

/** The job today: a tower still going up, its next block on the hook */
export const site = (density: number) =>
  sprite(260, 260, 500, 50, density, (c) => {
    const r = random(37);
    shore(c, r, 220);
    tower(c, r, [[-150, -4], [-150, -150], [-86, -150], [-86, -4]], { floor: 10, lit: 0.3 });
    tower(c, r, [[92, -4], [92, -188], [160, -188], [160, -4]], { floor: 10, lit: 0.3 });
    tower(c, r, [[-84, -4], [-84, -318], [62, -318], [62, -4]], { floor: 12, lit: 0.5, wall: "#8fc0da" });
    // Open floors at the top, columns only
    c.strokeStyle = INK;
    for (const y of [-346, -374]) {
      box(c, -84, y, y === -346 ? 146 : 88, 5, CONCRETE);
      c.lineWidth = 3;
      for (let x = -82; x <= (y === -346 ? 60 : 4); x += 20) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x, y + 28);
        c.stroke();
      }
    }
    // Crane: lattice mast and jib
    const lattice = (x1: number, y1: number, x2: number, y2: number, wide: number) => {
      const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / wide);
      const [dx, dy] = [(x2 - x1) / n, (y2 - y1) / n];
      const [nx, ny] = [-dy, dx];
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.moveTo(x1 + nx, y1 + ny);
      c.lineTo(x2 + nx, y2 + ny);
      for (let i = 0; i < n; i++) {
        const side = i % 2;
        c.moveTo(x1 + dx * i + nx * side, y1 + dy * i + ny * side);
        c.lineTo(x1 + dx * (i + 1) + nx * (1 - side), y1 + dy * (i + 1) + ny * (1 - side));
      }
      // Yellow steel with an ink edge, so it holds against the evening sky
      c.strokeStyle = INK;
      c.lineWidth = 3.8;
      c.stroke();
      c.strokeStyle = "#ffb21f";
      c.lineWidth = 2;
      c.stroke();
      c.strokeStyle = INK;
    };
    lattice(80, -4, 80, -440, 13);
    lattice(200, -430, -190, -430, 11);
    c.beginPath();
    c.moveTo(86, -482);
    c.lineTo(-150, -441);
    c.moveTo(86, -482);
    c.lineTo(186, -441);
    c.moveTo(80, -440);
    c.lineTo(86, -482);
    c.lineTo(93, -440);
    c.stroke();
    box(c, 164, -430, 30, 26, CONCRETE);
    c.beginPath();
    c.moveTo(-40, -430);
    c.lineTo(-40, -412);
    c.lineTo(-62, -400);
    c.moveTo(-40, -412);
    c.lineTo(-18, -400);
    c.stroke();
    box(c, -64, -400, 48, 21, RED);
    trees(c, r, -196, 200, 2, 26);
  });

/** Ba Son bridge, seen from the water: the deck passes over the boat */
export const gate = (reach: number, density: number) =>
  sprite(reach, reach, 460, 60, density, (c) => {
    const r = random(48);
    const [foot, tip, deck] = [-300, -350, -96];
    c.strokeStyle = INK;
    for (let i = 0; i < 24; i++) {
      const t = i / 23;
      const x = lerp(tip, foot, t * 0.5);
      const y = lerp(-440, deck, t * 0.5);
      c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(foot - 60 - (1 - t) * (reach - 330), deck);
      if (i % 2) {
        c.moveTo(x, y);
        c.lineTo(foot + 50 + (1 - t) * 330, deck);
      }
      c.stroke();
    }
    c.fillStyle = CONCRETE;
    c.fillRect(-reach, deck, reach * 2, 24);
    c.fillStyle = INK;
    c.fillRect(-reach, deck - 2, reach * 2, 4);
    c.fillRect(-reach, deck + 13, reach * 2, 12);
    for (let x = -reach; x < reach; x += 9) c.fillRect(x, deck - 11, 1.6, 10);
    c.fillRect(-reach, deck - 12, reach * 2, 2);
    c.beginPath();
    c.moveTo(tip - 4, -442);
    c.lineTo(tip + 9, -446);
    c.lineTo(foot + 20, 6);
    c.lineTo(foot - 20, 6);
    c.closePath();
    c.fillStyle = CONCRETE;
    c.fill();
    c.lineWidth = 2.4;
    c.stroke();
    for (const x of [foot, 330]) {
      box(c, x - 26, deck + 24, 52, 74, CONCRETE);
      c.fillStyle = INK;
      for (let s = x + 26, gap = 2; s > x - 14; s -= gap, gap *= 1.22) c.fillRect(s, deck + 24, 1.3, 74);
      box(c, x - 40, -4, 80, 12, EARTH);
    }
    c.fillStyle = "rgba(9, 58, 92, 0.75)";
    for (let i = 0; i < 30; i++) {
      const x = (i % 2 ? foot : 330) + (r() - 0.5) * 110;
      const y = 14 + r() * 34;
      c.fillRect(x - 16, y, 24 + r() * 26, 1.8);
    }
  });

/** One side of the city, laid out from the river outwards: `side` -1 has Bitexco, 1 has Landmark 81 */
export const district = (side: -1 | 1, reach: number, unit: number, density: number) =>
  sprite(side < 0 ? reach : 0, side < 0 ? 0 : reach, 330 * unit, 10, density, (c) => {
    const r = random(side < 0 ? 81 : 18);
    const from = 150 * unit;
    const at = (side < 0 ? 262 : 300) * unit;
    const put = (start: number, end: number, low: number, high: number) => {
      for (let d = start; d < end; ) {
        const w = (20 + r() * 30) * unit;
        const h = lerp(low, high, r()) * unit;
        const x = side < 0 ? -d - w : d;
        const step = r() < 0.45 ? h * 0.16 : 0;
        tower(c, r, [[x, 0], [x, -h], [x + w * 0.55, -h], [x + w * 0.55, step - h], [x + w, step - h], [x + w, 0]], { floor: 5 + r() * 4 });
        d += w + r() * 8 * unit;
      }
    };
    put(from, at - 30 * unit, 26, 70);
    put(at + 34 * unit, at + 230 * unit, 50, 128);
    put(at + 230 * unit, reach, 30, 92);
    if (side < 0) bitexco(c, r, -at, 0, 226 * unit, 0);
    else landmark(c, r, at, 0, 272 * unit, 0);
    if (side < 0) trees(c, r, -reach, -from + 14 * unit, 1, 19 * unit);
    else trees(c, r, from - 14 * unit, reach, 1, 19 * unit);
  });

export const clump = (density: number) =>
  sprite(300, 300, 300, 30, density, (c) => {
    const r = random(7);
    palm(c, r, -30, 26, 235, -0.05);
    palm(c, r, 74, 28, 150, 0.2);
  });

/** The rower from behind, standing between two crossed oars. `stroke` runs from -1 to 1. */
export function rower(c: Ctx, x: number, y: number, scale: number, tilt: number, stroke: number, onWater: boolean) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(scale, scale);
  c.lineCap = "round";
  c.lineJoin = "round";
  if (onWater) {
    // The boat's shadow on the water
    c.fillStyle = "rgba(9, 58, 92, 0.45)";
    c.beginPath();
    c.ellipse(0, 9, 62, 11, 0, 0, Math.PI * 2);
    c.fill();
  }
  c.strokeStyle = INK;
  c.lineWidth = 2;
  // Woven roof
  c.fillStyle = STRAW;
  c.beginPath();
  c.moveTo(-25, -8);
  c.bezierCurveTo(-27, -46, 27, -46, 25, -8);
  c.fill();
  c.stroke();
  c.beginPath();
  for (const side of [-1, 1]) for (const n of [0.35, 0.7]) {
    c.moveTo(side * 25 * n, -8);
    c.quadraticCurveTo(side * 25 * n, -28, side * 12 * n, -36);
  }
  c.stroke();
  c.lineWidth = 3;
  c.strokeStyle = DARK_WOOD;
  for (const side of [-1, 1]) {
    const [bx, by] = [side * (64 + stroke * 5), 8 - Math.max(0, stroke) * 11];
    c.beginPath();
    c.moveTo(side * -7, -42 + stroke * 3);
    c.lineTo(bx, by);
    c.stroke();
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(lerp(side * -7, bx, 0.8), lerp(-42, by, 0.8));
    c.lineTo(bx, by);
    c.stroke();
    c.lineWidth = 3;
  }
  c.strokeStyle = INK;
  c.fillStyle = SHIRT;
  c.beginPath();
  c.moveTo(-11, -2);
  c.lineTo(-10, -44);
  c.quadraticCurveTo(0, -56, 10, -44);
  c.lineTo(11, -2);
  c.fill();
  c.lineWidth = 2;
  c.fillStyle = HAT;
  c.beginPath();
  c.moveTo(-23, -52);
  c.quadraticCurveTo(-8, -60, 0, -73);
  c.quadraticCurveTo(8, -60, 23, -52);
  c.quadraticCurveTo(0, -45, -23, -52);
  c.fill();
  c.stroke();
  c.fillStyle = WOOD;
  c.beginPath();
  c.moveTo(-35, -13);
  c.quadraticCurveTo(0, -1, 35, -13);
  c.lineTo(24, 9);
  c.quadraticCurveTo(0, 17, -24, 9);
  c.closePath();
  c.fill();
  c.stroke();
  c.restore();
}
