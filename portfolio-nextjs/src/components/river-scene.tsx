"use client";

import { useRef } from "react";
import { DEEP_SEA, GLINT, HAZE, INK, bitexco, boat, bridge, clamp, fit, landmark, lerp, palm, random, sea, sky, sunset, tower, trees } from "./draw";
import { useScene } from "./use-frame";

interface Dash {
  x: number;
  y: number;
  length: number;
  depth: number;
  phase: number;
}

/** The river at the city again, at dusk, with the lights coming on. */
export function RiverScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useScene(ref, () => {
    const canvas = ref.current!;
    let ctx = canvas.getContext("2d")!;
    let [W, H, horizon, unit] = [0, 0, 0, 1];
    let city: HTMLCanvasElement;
    let bank: HTMLCanvasElement;
    let dashes: Dash[] = [];
    let glints: Dash[] = [];
    // Pointer rings on the water, newest last
    const rings: { x: number; y: number; born: number }[] = [];

    canvas.parentElement!.addEventListener("pointermove", (event) => {
      const box = canvas.getBoundingClientRect();
      const [x, y] = [event.clientX - box.left, event.clientY - box.top];
      const last = rings.at(-1);
      if (y < horizon || (last && Math.hypot(last.x - x, last.y - y) < 46)) return;
      rings.push({ x, y, born: performance.now() / 1000 });
      if (rings.length > 7) rings.shift();
    });

    const layer = (paint: (c: CanvasRenderingContext2D) => void) => {
      const sheet = document.createElement("canvas");
      paint(fit(sheet, W, H));
      return sheet;
    };

    return {
      refit() {
        if (W) ctx = fit(canvas, W, H);
      },

      resize(width, height) {
        if (!width || (width === W && height === H)) return;
        [W, H] = [width, height];
        ctx = fit(canvas, W, H);
        const narrow = W < 720;
        unit = narrow ? clamp(W / 620, 0.55, 1) : clamp(Math.min(W / 1440, H / 760), 0.62, 1.4);
        horizon = Math.round(H * 0.6);

        city = layer((c) => {
          const r = random(81);
          const lit = 0.42;
          // Far blocks, a warm haze behind everything
          for (let x = -10; x < W; ) {
            const w = (18 + r() * 34) * unit;
            const swell = 0.45 + 0.55 * Math.sin(clamp(x / W) * Math.PI * 1.25);
            const h = (24 + r() * 82) * unit * Math.max(0.3, swell);
            c.fillStyle = HAZE[Math.floor(r() * 3)];
            c.fillRect(x, horizon - h, w - 2, h);
            x += w;
          }
          const blocks = (from: number, to: number, low: number, high: number) => {
            for (let x = from; x < to; ) {
              const w = (20 + r() * 30) * unit;
              const h = lerp(low, high, r()) * unit;
              const step = r() < 0.45 ? h * 0.16 : 0;
              tower(c, r, [[x, horizon], [x, horizon - h], [x + w * 0.55, horizon - h], [x + w * 0.55, horizon - h + step], [x + w, horizon - h + step], [x + w, horizon]], { floor: 5 + r() * 4, lit });
              if (r() < 0.3) {
                c.fillStyle = INK;
                c.fillRect(x + w * 0.25, horizon - h - 13 * unit, 1.2, 13 * unit);
              }
              x += w + r() * 9 * unit;
            }
          };
          if (!narrow) bridge(c, -20, W * 0.47, W * 0.385, horizon - 17 * unit, 128 * unit);
          blocks(W * (narrow ? 0.02 : 0.48), W * (narrow ? 0.3 : 0.56), 30, 92);
          bitexco(c, r, W * (narrow ? 0.25 : 0.592), horizon, 226 * unit, lit);
          blocks(W * (narrow ? 0.33 : 0.625), W * (narrow ? 0.6 : 0.72), 40, 112);
          blocks(W * (narrow ? 0.62 : 0.745), W * (narrow ? 0.78 : 0.83), 34, 88);
          landmark(c, r, W * (narrow ? 0.83 : 0.865), horizon, 338 * unit, lit);
          blocks(W * 0.9, W + 20, 26, 84);
          trees(c, r, W * (narrow ? 0 : 0.465), W + 10, horizon + 1, 19 * unit);
        });

        bank = layer((c) => {
          const r = random(7);
          const s = narrow ? 0.72 : 1;
          palm(c, r, W * 0.015, H + 26, 235 * unit * s, 0.22);
          palm(c, r, W * 0.1, H + 34, 165 * unit * s, 0.1);
          palm(c, r, W * 0.985, H + 26, 260 * unit * s, -0.22);
          if (!narrow) palm(c, r, W * 0.9, H + 38, 190 * unit, -0.12);
        });

        const r = random(1986);
        dashes = [];
        const rows = Math.round((H - horizon) / 6.2);
        for (let i = 0; i < rows; i++) {
          const depth = i / rows;
          const y = horizon + 5 + (H - horizon) * Math.pow(depth, 1.35);
          for (let x = -40 + r() * 60; x < W + 20; ) {
            const length = (16 + r() * 92) * (0.5 + depth * 1.5) * unit;
            if (r() < 0.63) dashes.push({ x, y: y + r() * 2, length, depth, phase: r() * 6.3 });
            x += length + (8 + r() * 60) * (0.6 + depth);
          }
        }
        glints = Array.from({ length: Math.round(rows * 1.5) }, () => {
          const depth = r();
          return { x: (r() - 0.5) * (1.5 - depth * 0.7), y: horizon + 4 + (H - horizon) * 0.86 * Math.pow(depth, 1.25), length: (0.35 + r() * 0.8) * (1 - depth * 0.45), depth, phase: r() * 6.3 };
        });
      },

      draw(time, still) {
        if (!city) return;
        const now = still ? 0 : time;
        const narrow = W < 720;
        const radius = (narrow ? 120 : 138) * unit;
        const sunX = W * (narrow ? 0.56 : 0.728);
        const sunY = horizon - radius * 0.3;

        ctx.clearRect(0, 0, W, H);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, horizon);
        ctx.clip();
        sky(ctx, W, horizon, sunX, radius);
        ctx.fillStyle = sunset(ctx, sunY, radius);
        ctx.beginPath();
        ctx.arc(sunX, sunY, radius, 0, Math.PI * 2);
        ctx.fill();
        // Cloud bars cut across the disc, as an engraver would leave them
        ctx.fillStyle = "#ffe9c2";
        [-0.34, -0.16, 0, 0.13, 0.24].forEach((at, i) => {
          const y = sunY + radius * at;
          ctx.fillRect(sunX - radius * 1.1 + Math.sin(now * 0.25 + i * 2) * 10 + i * 9, y, radius * (2 - i * 0.17), 1.6 + i * 0.7);
        });
        ctx.restore();
        sea(ctx, W, horizon, H);
        ctx.drawImage(city, 0, 0, W, H);

        while (rings.length && now - rings[0].born > 2.6) rings.shift();
        const lift = (x: number, y: number) => {
          let up = 0;
          for (const ring of rings) {
            const age = now - ring.born;
            if (age < 0 || age > 2.6) continue;
            const distance = Math.hypot(x - ring.x, (y - ring.y) * 2.4);
            const off = (distance - age * 125) / 26;
            if (Math.abs(off) < 2.6) up += Math.cos(off * 1.6) * Math.exp(-off * off * 0.6) * (1 - age / 2.6) * 7;
          }
          return up;
        };

        const wave = (x: number, y: number, length: number, depth: number, phase: number) => {
          const steps = Math.max(2, Math.round(length / 16));
          for (let i = 0; i <= steps; i++) {
            const at = x + (length * i) / steps;
            const up = Math.sin(at * 0.021 + phase + now * 0.9) * (0.6 + depth * 2.6) + (still || !rings.length ? 0 : lift(at, y));
            if (i) ctx.lineTo(at, y - up);
            else ctx.moveTo(at, y - up);
          }
        };

        ctx.lineCap = "round";
        // Four weights are enough for depth, each once in shadow and once in light
        for (let pass = 0; pass < 8; pass++) {
          const band = pass >> 1;
          ctx.strokeStyle = pass % 2 ? "rgba(255, 255, 255, 0.62)" : DEEP_SEA;
          ctx.lineWidth = 0.65 + band * 0.42;
          ctx.beginPath();
          for (let i = pass % 2; i < dashes.length; i += 2) {
            const d = dashes[i];
            if (Math.min(3, Math.floor(d.depth * 4)) === band)
              wave(d.x + Math.sin(now * 0.22 + d.phase) * 7 * (0.4 + d.depth), d.y, d.length, d.depth, d.phase);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = GLINT;
        for (let band = 0; band < 3; band++) {
          ctx.lineWidth = 2 + band * 1.5;
          ctx.beginPath();
          for (const g of glints) {
            if (Math.min(2, Math.floor(g.depth * 3)) !== band) continue;
            const length = g.length * radius * (0.75 + 0.25 * Math.sin(now * 0.8 + g.phase));
            wave(sunX + g.x * radius - length / 2, g.y, length, g.depth, g.phase);
          }
          ctx.stroke();
        }

        const boatX = W * (narrow ? 0.3 : 0.4);
        const boatY = lerp(horizon, H, narrow ? 0.44 : 0.46);
        const bob = Math.sin(now * 1.1) * 1.6 + (still ? 0 : lift(boatX, boatY) * 0.5);
        // The boat's shadow on the water
        ctx.fillStyle = "rgba(9, 58, 92, 0.45)";
        ctx.beginPath();
        ctx.ellipse(boatX, boatY + 8 * unit, 92 * unit, 10 * unit, 0, 0, Math.PI * 2);
        ctx.fill();
        boat(ctx, boatX, boatY - bob, 1.25 * unit * (narrow ? 0.9 : 1), Math.sin(now * 0.8) * 0.02);
        ctx.drawImage(bank, 0, 0, W, H);
      },
    };
  });

  return <canvas ref={ref} aria-hidden="true" className="scene" />;
}
