"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Runs a GSAP setup against the returned ref while `query` matches, and undoes it
 * otherwise. Pass the language as `key` when the setup touches translated text.
 */
export function useScrollMotion<T extends HTMLElement>(
  setup: (element: T) => void | (() => void),
  key = "",
  query = MOTION_OK
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(query, () => (ref.current ? setup(ref.current) : undefined));
    return () => media.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- setup is inline; key says when it changes
  }, [key, query]);

  return ref;
}
