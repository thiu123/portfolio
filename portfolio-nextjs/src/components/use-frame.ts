"use client";

import { useEffect, type RefObject } from "react";
import { detail } from "./draw";

interface Scene {
  /** Rebuilds whatever depends on the size of the element */
  resize: (width: number, height: number) => void;
  /** Applies a new canvas resolution without rebuilding the drawings */
  refit: () => void;
  /** Paints one frame. `still` is true when the visitor asked for less motion */
  draw: (seconds: number, still: boolean) => void;
}

/** Runs a job when the browser has a moment to spare. Safari has no requestIdleCallback. */
export const whenIdle = (job: () => void) => {
  if ("requestIdleCallback" in window) window.requestIdleCallback(job, { timeout: 1500 });
  else setTimeout(job, 60);
};

/** Frames per measurement, and the average in ms above which a frame counts as slow */
const SAMPLE = 40;
const SLOW = 22;

/**
 * Watches the pace of the frames. A device that can't keep up gets a softer canvas,
 * unless that turns out not to help (a phone in low power mode is capped at 30 frames).
 */
const pace = { last: 0, sum: 0, count: 0, before: 0, settled: false };

function keepPace(time: number) {
  const gap = time - pace.last;
  pace.last = time;
  // Not two frames in a row: the scene was off screen or the tab was hidden
  if (pace.settled || gap > 250) return false;
  pace.sum += gap;
  if (++pace.count < SAMPLE) return false;
  const average = pace.sum / pace.count;
  pace.sum = pace.count = 0;
  if (pace.before && average > pace.before * 0.9) {
    detail.level = Math.min(1, detail.level / 0.7);
    pace.settled = true;
    return true;
  }
  pace.before = 0;
  if (average < SLOW) return false;
  if (detail.level < 0.5) {
    pace.settled = true;
    return false;
  }
  pace.before = average;
  detail.level *= 0.7;
  return true;
}

const scenes = new Set<Scene>();

/** Runs a scene on every frame while its element is on screen. */
export function useScene(ref: RefObject<HTMLElement | null>, create: () => Scene) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const scene = create();
    scenes.add(scene);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let built = false;
    let gone = false;

    const paint = (time: number) => {
      frame = 0;
      if (!built) return;
      if (!query.matches && keepPace(time)) scenes.forEach((s) => s.refit());
      scene.draw(time / 1000, query.matches);
      if (visible && !query.matches) request();
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const build = () => {
      if (gone) return;
      built = true;
      scene.resize(element.clientWidth, element.clientHeight);
      scene.draw(performance.now() / 1000, query.matches);
    };

    // Scenes further down are drawn in a quiet moment, or as soon as the visitor gets near them
    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && !built && build(), { rootMargin: "100% 0px" });
    const sizes = new ResizeObserver(() => built && build());
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
    });
    const later = window.setTimeout(() => whenIdle(() => !built && build()), 2600);

    near.observe(element);
    sizes.observe(element);
    sight.observe(element);
    query.addEventListener("change", request);
    return () => {
      gone = true;
      scenes.delete(scene);
      clearTimeout(later);
      cancelAnimationFrame(frame);
      near.disconnect();
      sizes.disconnect();
      sight.disconnect();
      query.removeEventListener("change", request);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a scene is created once per mount
  }, []);
}
