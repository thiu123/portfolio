"use client";

import Image from "next/image";
import { useRef } from "react";
import { GITHUB_URL } from "@/lib/site";
import { INK, SEA, clamp, ease, fit, lerp, random, sunset } from "./draw";
import { useScene } from "./use-frame";

/** Lines of "text" on a blank page, as shares of the page: left, top, width. */
const LINES = Array.from({ length: 13 }, (_, i) => ({ x: 0.13, y: 0.13 + i * 0.06, w: i === 4 || i === 12 ? 0.42 : 0.74 }));

const Half = ({ side }: { side: "left" | "right" }) => (
  <span className={`half ${side}`}>
    <Image src="/book_store.jpg" alt="" width={2880} height={1800} sizes="(min-width: 960px) 62vw, 100vw" />
  </span>
);

const Lines = () => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    {LINES.map((l) => (
      <line key={l.y} x1={l.x * 100} x2={(l.x + l.w) * 100} y1={l.y * 100} y2={l.y * 100} stroke={INK} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    ))}
  </svg>
);

/** Ripples straighten into lines of text, the sun drops in as the bookmark, the page turns to the shop. */
export function BookStore() {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  useScene(ref, () => {
    const canvas = canvasRef.current!;
    const book = bookRef.current!;
    let ctx = canvas.getContext("2d")!;
    let [W, H] = [0, 0];
    let shown = -1;
    const r = random(24);
    const strokes = [0, 1].flatMap((page) =>
      LINES.map((l) => ({ ...l, page, fromX: r() * 1.05 - 0.1, fromY: r(), fromW: 0.05 + r() * 0.13, phase: r() * 6.3 }))
    );
    const spare = Array.from({ length: 90 }, () => ({ x: r() * 1.1 - 0.05, y: r(), w: 0.03 + r() * 0.1, phase: r() * 6.3 }));

    return {
      resize() {
        [W, H] = [canvas.clientWidth, canvas.clientHeight];
        ctx = fit(canvas, W, H);
      },
      refit() {
        ctx = fit(canvas, W, H);
      },
      draw(time, still) {
        const track = ref.current!.getBoundingClientRect();
        // All measuring comes before the first change, or the browser has to lay the page out twice
        const stage = canvas.getBoundingClientRect();
        const box = book.getBoundingClientRect();
        const travel = track.height - H;
        const p = still || travel < 40 ? 1 : clamp(-track.top / travel);
        const settle = ease(p, 0, 0.36);
        const open = ease(p, 0.44, 0.86);
        if (p !== shown) {
          shown = p;
          book.style.setProperty("--paper-in", String(ease(p, 0.35, 0.41)));
          book.style.setProperty("--turn", `${-180 * open}deg`);
          book.style.setProperty("--shade", String(Math.sin(open * Math.PI) * 0.13));
        }

        ctx.clearRect(0, 0, W, H);
        const [bx, by, bw, bh] = [box.left - stage.left, box.top - stage.top, box.width, box.height];
        ctx.lineCap = "round";
        ctx.lineWidth = 1.6;

        const ripple = (x: number, y: number, w: number, phase: number, height: number) => {
          for (let i = 0; i <= 10; i++) {
            const at = x + (w * i) / 10;
            const up = Math.sin(at * 0.022 + phase + time * 0.9) * height;
            if (i) ctx.lineTo(at, y - up);
            else ctx.moveTo(at, y - up);
          }
        };
        // The canvas hands its lines to the page once they have landed
        const hand = 1 - ease(p, 0.38, 0.43);
        if (hand > 0) {
          ctx.globalAlpha = hand;
          ctx.beginPath();
          for (const s of strokes)
            ripple(
              lerp(s.fromX * W, bx + (s.page + s.x) * (bw / 2), settle),
              lerp(s.fromY * H, by + s.y * bh, settle),
              lerp(s.fromW * W, s.w * (bw / 2), settle),
              s.phase,
              4 * (1 - settle)
            );
          // Water turns to ink as the lines land on the page
          ctx.strokeStyle = SEA;
          ctx.stroke();
          ctx.globalAlpha = hand * settle;
          ctx.strokeStyle = INK;
          ctx.stroke();
          ctx.strokeStyle = SEA;
          ctx.globalAlpha = 1 - ease(p, 0.06, 0.28);
          ctx.beginPath();
          for (const s of spare) ripple(s.x * W, s.y * H, s.w * W, s.phase, 4);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Sun to bookmark: one shape, from a disc to a ribbon hanging off the spine
        const fall = ease(p, 0.02, 0.32);
        const fold = ease(p, 0.26, 0.42);
        const radius = Math.min(W * 0.1, 92);
        const [w, h] = [lerp(radius * 2, Math.max(18, bw * 0.034), fold), lerp(radius * 2, bh * 0.24, fold)];
        const cx = lerp(W * 0.72, bx + bw * 0.94, fall);
        const top = lerp(-radius * 1.2, by - bh * 0.035 - (1 - fold) * radius * 0.6, fall);
        const notch = fold * w * 0.42;
        const round = lerp(radius, 0, fold);
        ctx.fillStyle = sunset(ctx, top + h / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(cx - w / 2 + round, top);
        ctx.arcTo(cx + w / 2, top, cx + w / 2, top + h, round);
        ctx.arcTo(cx + w / 2, top + h, cx, top + h, round);
        ctx.lineTo(cx, top + h - notch);
        ctx.arcTo(cx - w / 2, top + h, cx - w / 2, top, round);
        ctx.arcTo(cx - w / 2, top, cx, top, round);
        ctx.fill();
      },
    };
  });

  return (
    <article className="bookstore" aria-labelledby="bookstore-title">
      <div ref={ref} className="track">
        <div className="pin">
          <div className="wrap">
            <a className="spread" href="https://github.com/thiu123/project_final" target="_blank" rel="noopener noreferrer" aria-label="THBookStore source code, with a screenshot of the storefront">
              <div ref={bookRef} className="book">
                <div className="page left"><Lines /></div>
                <div className="page right"><Half side="right" /></div>
                <div className="leaf">
                  <div className="page front"><Lines /></div>
                  <div className="page back"><Half side="left" /></div>
                </div>
              </div>
            </a>
            <div className="intro">
              <h3 id="bookstore-title">THBookStore</h3>
              <p>My final-year project: an online store for print books and eBooks. I built both sides, the shop and admin panel people see and the API behind them.</p>
              <p className="stack">Nuxt 3, TypeScript, Pinia, Tailwind CSS, NestJS, MongoDB</p>
              <a className="text-link" href="https://github.com/thiu123/project_final" target="_blank" rel="noopener noreferrer">Source code</a>
            </div>
          </div>
          <canvas ref={canvasRef} aria-hidden="true" />
        </div>
      </div>
      <div className="wrap">
        <dl className="notes">
          <div>
            <dt>The hard part: reading in the browser</dt>
            <dd>The eBook reader runs on PDF.js. Visitors can read a preview, and where it ends the page asks whether they want to buy the rest.</dd>
          </div>
          <div>
            <dt>Finding and paying</dt>
            <dd>Live search, category and price filters, and a checkout that takes vouchers, VNPay and cash on delivery.</dd>
          </div>
          <div>
            <dt>Behind the counter</dt>
            <dd>A REST API for books, orders and users, with routes only an admin can reach.</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

const thread = [
  ["What is it?", "A messaging app for teams, in the style of Slack: public and private channels, direct messages, replies, reactions, search and file sharing."],
  ["What did you build?", "All of it. The interface is Next.js with Zustand and Tailwind CSS. The backend is NestJS with JWT sign-in and MySQL."],
  ["What was hard?", "Keeping your place. History loads as you scroll up without the page jumping, and a search result takes you straight to its message."],
  ["And the real-time part?", "Socket.IO carries presence, typing indicators and read receipts, so they change while you watch."],
];

export function Chat() {
  return (
    <article className="chat wrap" aria-labelledby="chat-title">
      <h3 id="chat-title">Realtime Chat</h3>
      <div className="shot">
        <Image src="/realtime_chat_app.jpg" alt="The chat app open on a channel, with messages, reactions and a shared file" width={2880} height={1800} sizes="(min-width: 960px) 66vw, 100vw" />
      </div>
      <dl className="thread">
        {thread.map(([ask, answer]) => (
          <div key={ask}>
            <dt>{ask}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
      <p className="links">
        <a className="text-link" href="https://github.com/thiu123/realtime-chat" target="_blank" rel="noopener noreferrer">Source code</a>
        <a className="text-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">All projects on GitHub</a>
      </p>
    </article>
  );
}
