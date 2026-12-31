"use client";

import { useRef } from "react";
import { CV_URL } from "@/lib/site";
import { DEEP_SEA, GLINT, HAZE, INK, clamp, ease, fit, lerp, random, sea, sky, sunset } from "./draw";
import { type Sprite, books, clump, district, gate, rower, site, sprite, stiltHouse } from "./landmarks";
import { useScene, whenIdle } from "./use-frame";

const milestones = [
  {
    when: "January 2022",
    title: "Computing degree",
    text: "Started a BSc (Hons) in Computing. THBookStore, further down this page, became the final-year project.",
  },
  {
    when: "November 2024",
    title: "Frontend Developer, PloggVN",
    text: "First job. Built and maintained the interfaces of two web products, Inservio and Synode, connected them to their APIs and tested each release.",
  },
  {
    when: "June 2025",
    title: "Frontend Developer, Smart Digitech",
    text: "Website templates that clients edit themselves, an analytics dashboard, and an ecommerce back office where I wrote about 100,000 of its 110,000 lines of frontend code.",
    now: "I still work here.",
  },
  {
    when: "January 2026",
    title: "Degree finished",
    text: "Finished the degree while working. Later that year I completed a 62-hour full-stack bootcamp to get better at the other side of the API.",
  },
];

/** Screens of scroll between two stops. The track height in globals.css is built from the same number. */
const STEP = 1.15;
/** Water near the surface, and the depth it settles into: --deep in globals.css, the next section */
const SHALLOW = [38, 138, 184];
const DEEP = [12, 74, 114];
/** How far the surface runs ahead of the next section */
const LEAD = 110;

interface Thing {
  /** Missing until it has been drawn */
  sprite?: Sprite;
  /** Stop at which it stands at its natural size */
  at: number;
  /** Sideways distance from the middle of the river, at that size */
  x: number;
  size: number;
}

/**
 * One river, one camera. The page opens on the city, then scrolling rows the boat
 * towards the sun: every landmark comes out of the distance and passes by.
 * At the end the sun sets and the river rises over the screen, into the next section.
 */
export function Voyage() {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useScene(canvasRef, () => {
    const canvas = canvasRef.current!;
    const next = document.getElementById("approach")!;
    let ctx = canvas.getContext("2d")!;
    let [W, H, horizon, unit] = [0, 0, 0, 1];
    let far: Sprite;
    let banks: Sprite[] = [];
    let things: Thing[] = [];
    let water: { q: number; x: number; length: number; phase: number }[] = [];
    let glints: { q: number; x: number; length: number; phase: number }[] = [];
    let start = 0;
    const landmarks: Sprite[] = [];
    // Drawings the graphics card hasn't seen yet
    let fresh: HTMLCanvasElement[] = [];
    // Drawings still to be made, one per quiet moment
    let queue: (() => void)[] = [];
    let waiting = false;
    // On phones the text stands above the sun, so the sun may not grow past it
    let limit = Infinity;

    const shown = new Map<HTMLElement, string>();
    const show = (element: HTMLElement, opacity: number, y: number) => {
      const hidden = opacity < 0.02;
      const state = hidden ? "" : `${opacity.toFixed(3)} ${y.toFixed(1)}`;
      if (shown.get(element) === state) return;
      shown.set(element, state);
      element.style.visibility = hidden ? "hidden" : "visible";
      if (hidden) return;
      element.style.opacity = opacity.toFixed(3);
      element.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };

    return {
      refit() {
        if (W) ctx = fit(canvas, W, H);
      },

      resize(width, height) {
        if (!width || (width === W && height === H)) return;
        // Phones resize the viewport when their address bar slides away; only a new width needs new drawings
        const redraw = width !== W || Math.abs(height - H) > 140;
        [W, H] = [width, height];
        ctx = fit(canvas, W, H);
        const narrow = W < 720;
        horizon = Math.round(H * (narrow && H < 760 ? 0.8 : 0.72));
        const tallest = Math.max(...[...listRef.current!.children].map((item) => (item as HTMLElement).offsetTop + (item as HTMLElement).offsetHeight));
        limit = narrow ? Math.max(48, (horizon - tallest - 14) / 1.42) : Infinity;
        if (!redraw) return;
        unit = narrow ? clamp(H / 1000, 0.6, 0.85) : clamp(Math.min(W / 1440, H / 800), 0.6, 1.5);

        const sharp = Math.min(window.devicePixelRatio || 1, 2) * (narrow ? 1.3 : 1.5);
        const spread = narrow ? 0.62 : 1;
        far = sprite(W * 0.75, W * 0.75, 110 * unit, 6, sharp * 0.7, (c) => {
          const r = random(5);
          for (let x = -W * 0.75; x < W * 0.75; ) {
            const w = (16 + r() * 34) * unit;
            const h = (16 + r() * 74) * unit * (0.45 + 0.55 * Math.abs(Math.sin(x / W * 5 + 1)));
            c.fillStyle = HAZE[Math.floor(r() * 3)];
            // Left open in the middle, where the sun stands
            if (Math.abs(x + w / 2) > Math.max(W * 0.13, 120 * unit)) c.fillRect(x, -h, w - 2, h);
            x += w;
          }
          c.fillStyle = "#3d7a4c";
          for (let x = -W * 0.75; x < W * 0.75; x += 5) c.fillRect(x, -2 - r() * 5 * unit, 6, 8);
        });
        const city = unit * spread;
        banks = [district(-1, W * 0.55, city, sharp), district(1, W * 0.55, city, sharp)];

        const plants = clump(sharp * 0.8);
        const mark = unit * (narrow ? (H < 660 ? 0.5 : 0.62) : 1.02);
        const side = W * (narrow ? 0.17 : 0.255);
        const density = sharp * mark * 1.3;
        const place = () => {
          things = [
            { sprite: landmarks[0], at: 1, x: side, size: mark },
            { sprite: landmarks[1], at: 2, x: -side, size: mark },
            { sprite: landmarks[2], at: 3, x: side, size: mark * 0.96 },
            { sprite: landmarks[3], at: 4, x: narrow ? W * 0.08 : 0, size: mark },
            ...[0, 0.75, 1.3, 1.85, 2.35, 2.8, 3.35].flatMap((at, i) => [
              { sprite: plants, at, x: -W * (at ? 0.62 + (i % 2) * 0.1 : 0.47), size: unit * (narrow ? 0.62 : 0.95) },
              { sprite: plants, at: at ? at + 0.22 : 0, x: W * (at ? 0.64 + (i % 3) * 0.06 : 0.47), size: unit * (narrow ? 0.7 : 1.05) },
            ]),
          ].sort((a, b) => b.at - a.at);
        };
        place();
        fresh = [far, ...banks, plants].flatMap((s) => s.levels);
        // The first view needs none of the landmarks, so they wait until the opening has played
        const span = Math.max(760, (W * 0.8) / mark);
        queue = [() => books(density), () => stiltHouse(density), () => site(density), () => gate(span, density)].map((paint, i) => () => {
          landmarks[i] = paint();
          fresh.push(...landmarks[i].levels);
          place();
        });

        const r = random(1986);
        water = Array.from({ length: narrow ? 260 : 520 }, () => ({ q: r(), x: (r() - 0.5) * 1.3, length: 0.35 + r(), phase: r() * 6.3 }));
        glints = Array.from({ length: 64 }, () => ({ q: r(), x: r() - 0.5, length: 0.3 + r() * 0.8, phase: r() * 6.3 }));
      },

      draw(time, still) {
        if (!W) return;
        const narrow = W < 720;
        const scrolled = still ? 0 : Math.max(0, -trackRef.current!.getBoundingClientRect().top) / (H * STEP);
        start ||= time;
        // The opening plays once, and not for someone who lands further down
        const t = still || scrolled > 0.05 ? 9 : time - start;
        if (t === 9) start = -9;
        const now = still ? 0 : time;
        if (queue.length && !waiting && t > 2) {
          waiting = true;
          whenIdle(() => {
            waiting = false;
            queue.shift()?.();
          });
        }

        // The camera slows down at every stop, so there is something to read beside something to look at
        const stop = Math.floor(Math.min(scrolled, 4));
        const part = Math.min(scrolled, 4.99) - stop;
        const cam = stop + lerp(part, ease(part, 0, 1), 0.75);
        // The next section comes up with the river, so its text is there as soon as the water is
        const surface = still ? Infinity : next.getBoundingClientRect().top - LEAD;
        const over = surface < -14 ? "under" : surface < 70 + 100 * unit ? "crossing" : "";
        // The bar steps aside while the boat and the surface cross it, then comes back in white (globals.css)
        if (document.body.dataset.water !== over) document.body.dataset.water = over;
        // The next section covers everything
        if (surface < -LEAD - 20) return;
        const fill = clamp(1 - surface / H);
        const swell = (x: number, lag: number) => surface + lag * 11 + Math.sin(x * 0.0085 + now * 0.9 + scrolled * 9 + lag * 1.7) * 7 + Math.sin(x * 0.021 - now * 0.6) * 3;
        const cx = W / 2;

        ctx.clearRect(0, 0, W, H);
        ctx.lineCap = "round";
        // Landmarks change size on every frame; the default filter makes their windows flicker
        ctx.imageSmoothingQuality = "medium";
        const ratio = canvas.width / W;
        const blit = (s: Sprite, x: number, y: number, scale: number) => {
          // The smallest drawing that is still at least as sharp as the screen
          const level = clamp(Math.floor(Math.log2(s.density / (scale * ratio))), 0, s.levels.length - 1);
          ctx.drawImage(s.levels[level], x + s.left * scale, y + s.top * scale, s.width * scale, s.height * scale);
        };

        /* Sun */
        const base = Math.min(H * (H < 700 ? 0.112 : 0.145), W * (narrow ? 0.24 : 0.16));
        const radius = Math.min(base * (1 + cam * 0.2), limit);
        const rise = ease(t, 0.35, 1.5);
        const sunY = lerp(horizon + radius * 1.05, horizon - radius * lerp(0.2, 0.42, clamp(cam / 2)), rise) + fill * radius * 1.3;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, horizon);
        ctx.clip();
        // The page starts white; the evening arrives with the sun
        ctx.globalAlpha = rise;
        sky(ctx, W, horizon, cx, Math.min(radius, W));
        ctx.globalAlpha = 1;
        ctx.fillStyle = sunset(ctx, sunY, radius);
        ctx.beginPath();
        ctx.arc(cx, sunY, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffe9c2";
        [-0.18, 0.04, 0.2, 0.33].forEach((at, i) => {
          const w = radius * (1.15 - i * 0.12);
          ctx.fillRect(cx - radius * [0.95, 0.1, 0.8, 0.3][i] + Math.sin(now * 0.22 + i * 2) * 12, sunY + radius * at, w, (1.4 + i * 0.7) * (1 + cam * 0.2));
        });
        ctx.restore();

        const open = ease(t, 0.45, 1.5);
        ctx.globalAlpha = open;
        sea(ctx, W, horizon, H);
        ctx.globalAlpha = 1;

        /* Horizon: the first thing on the page is this line */
        const reach = W * 0.52 * ease(t, 0, 0.75);
        ctx.fillStyle = INK;
        ctx.fillRect(cx - reach, horizon - 1, reach * 2, 2);

        const up = ease(t, 0.7, 1.75);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, horizon + 60 - (horizon + 60) * up, W, H);
        if (up < 1) ctx.clip();
        if (up) blit(far, cx, horizon + 2, 1 + cam * 0.07);
        ctx.restore();

        /* Water: strokes run from the horizon towards the viewer as the boat moves */
        const depth = H - horizon;
        const travel = cam * 0.85 + now * 0.008;
        // Troughs and crests: every other stroke catches the light
        for (let pass = 0; pass < 8; pass++) {
          const band = pass >> 1;
          ctx.strokeStyle = pass % 2 ? "rgba(255, 255, 255, 0.62)" : DEEP_SEA;
          ctx.lineWidth = (0.7 + band * 0.55) * (narrow ? 0.8 : 1);
          ctx.beginPath();
          for (let i = pass % 2; i < water.length; i += 2) {
            const d = water[i];
            const q = (d.q + travel) % 1;
            if (Math.floor(q * 4) !== band) continue;
            const x = cx + d.x * W * (0.85 + q * 1.1);
            const length = d.length * (16 + q * 130) * unit;
            if (x > W + 20 || x + length < -20 || Math.abs(x - cx) > W * 0.62 * open) continue;
            const y = horizon + 4 + (depth + 10) * Math.pow(q, 1.6);
            const swell = Math.sin(now * 0.9 + d.phase) * (0.5 + q * 2.6);
            ctx.moveTo(x, y + swell);
            ctx.quadraticCurveTo(x + length / 2, y - swell - q * 3, x + length, y + swell * 0.4);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = GLINT;
        for (let band = 0; band < 3; band++) {
          ctx.lineWidth = 2 + band * 1.7;
          ctx.beginPath();
          for (const g of glints) {
            if (Math.floor(g.q * 3) !== band || g.q > open) continue;
            const w = Math.min(radius, W * 0.4) * g.length * (1 - g.q * 0.35) * (0.75 + 0.25 * Math.sin(now * 0.8 + g.phase));
            const x = cx + g.x * Math.min(radius, W * 0.4) * 1.5 - w / 2;
            const y = horizon + 5 + depth * 0.94 * Math.pow(g.q, 1.3);
            ctx.moveTo(x, y);
            ctx.lineTo(x + w, y + Math.sin(now + g.phase));
          }
          ctx.stroke();
        }

        /* The city parts to both sides first */
        const past = 1 - cam * 0.95;
        if (past > 0.2) {
          const scale = 1 / past;
          ctx.save();
          ctx.globalAlpha = 1 - ease(scale, 2.2, 4.2);
          ctx.beginPath();
          ctx.rect(0, horizon + 20 - 340 * unit * up, W, H * 2);
          if (up < 1) ctx.clip();
          if (up) banks.forEach((b) => blit(b, cx, horizon + 2 + (scale - 1) * 26, scale));
          ctx.restore();
        }

        const rowing = () => {
          const come = ease(t, 0.8, 1.9);
          const afloat = horizon + depth * lerp(1.5, narrow ? 0.5 : 0.52, come);
          // The rising water lifts the boat
          const y = Math.min(afloat, swell(W / 2, 0) - 9 * unit);
          const bob = Math.sin(now * 1.1) * 1.8;
          rower(ctx, cx, y + bob, unit * (narrow ? 1.05 : 1.2), Math.sin(now * 0.8) * 0.018, Math.sin(now * 1.3 + cam * 16), y === afloat);
        };

        /* Everything else, far to near, with the boat in its place among them */
        let rowed = false;
        for (const thing of things) {
          const distance = 1 + (thing.at - cam) * 2;
          if (!thing.sprite || distance > 5.6 || distance < 0.24) continue;
          const scale = 1 / distance;
          if (scale > 1.05 && !rowed) {
            rowing();
            rowed = true;
          }
          const plant = Math.abs(thing.x) > W * 0.4;
          const first = thing.at === 0 ? ease(t, 1.1, 2) : 1;
          // The first view belongs to the city: landmarks wait until the boat sets off
          const wait = plant ? ease(t, 1.2, 2) : ease(cam, 0.03, 0.3);
          const ground = horizon + depth * (plant ? 0.98 : 0.3) * scale;
          ctx.globalAlpha = wait * ease(scale, 0.18, 0.3) * (1 - ease(scale, 2.1, 3.9));
          blit(thing.sprite, cx + thing.x * scale, ground + (1 - first) * 320 * unit, scale * thing.size);
        }
        ctx.globalAlpha = 1;
        if (!rowed) rowing();
        if (surface < H + 20) {
          const crest = (lag: number) => {
            ctx.beginPath();
            for (let x = -10; x <= W + 20; x += 14) ctx.lineTo(x, swell(x, lag));
          };
          const water = ctx.createLinearGradient(0, surface, 0, surface + LEAD);
          water.addColorStop(0, `rgb(${SHALLOW.map((v, i) => Math.round(lerp(v, DEEP[i], fill))).join()})`);
          water.addColorStop(1, `rgb(${DEEP.join()})`);
          crest(0);
          ctx.lineTo(W + 20, H + 60);
          ctx.lineTo(-10, H + 60);
          ctx.fillStyle = water;
          ctx.fill();
          ctx.lineWidth = 3;
          for (const lag of [0, 1, 2.4]) {
            crest(lag);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(0.8 - lag * 0.25) * (1 - ease(fill, 0.8, 1))})`;
            ctx.stroke();
          }
        }
        // Shown once as a dot, so its first real appearance doesn't hold up a scroll
        const first = fresh.pop();
        if (first) ctx.drawImage(first, 0, H - 1, 1, 1);

        if (still) {
          shown.clear();
          for (const element of [openingRef.current!, ...(listRef.current!.children as unknown as HTMLElement[])]) element.removeAttribute("style");
          return;
        }
        show(openingRef.current!, 1 - ease(scrolled, 0.08, 0.36), -scrolled * H * 0.12);
        [...listRef.current!.children].forEach((item, i) => {
          const away = scrolled - (i + 1);
          show(item as HTMLElement, 1 - ease(Math.abs(away), 0.26, 0.46), away * -70);
        });
      },
    };
  });

  return (
    <section id="top" ref={trackRef} className="voyage" aria-labelledby="hero-title">
      <div className="stage">
        <canvas ref={canvasRef} aria-hidden="true" />
        <div ref={openingRef} className="opening">
          <h1 id="hero-title">
            <span><span>I build interfaces that feel </span></span>
            <span><span>as good as they work.</span></span>
          </h1>
          <p>Frontend developer in Ho Chi Minh City. I build web products, from the interface to the API behind it.</p>
          <div className="actions">
            <a href="#work" className="button">See my work</a>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="text-link">View CV</a>
          </div>
        </div>
        <h2 className="unseen">The way here</h2>
        <ol ref={listRef} className="stops">
          {milestones.map((m) => (
            <li key={m.when}>
              <p className="when">{m.when}</p>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              {m.now && <p className="now">{m.now}</p>}
            </li>
          ))}
        </ol>
      </div>
      <span id="journey" className="stop-one" />
    </section>
  );
}
