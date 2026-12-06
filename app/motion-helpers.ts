"use client";

import {
  useCallback,
  useRef,
  useSyncExternalStore,
  type RefObject,
} from "react";
import {
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  type MotionValue,
} from "motion/react";

/* Shared helpers for the scroll-motion layer (motion spec §8).
   All scrubbed motion is transform/opacity only and driven by motion
   values — never by useState + scroll listeners (no React re-render
   per scroll event, no layout thrash). */

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const subscribeMounted = () => () => {};
/** Stable server snapshot preserves visible, non-animated server HTML. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false,
  );
}

export function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

/**
 * Pin/sticky progress driven by the page scroll position.
 * The caller measures its own scroll range (start/end scrollY in px) into
 * `rangeRef` — e.g. a sticky element's exact pin duration — and this hook
 * turns it into a spring-smoothed 0→1 motion value. The range is read from
 * a ref inside the scroll handler, so re-measuring on resize never needs
 * a new useTransform input range.
 */
export function useMeasuredProgress(): {
  rangeRef: RefObject<{ start: number; end: number }>;
  progress: MotionValue<number>;
  raw: MotionValue<number>;
} {
  const { scrollY } = useScroll();
  const raw = useMotionValue(0);
  const rangeRef = useRef({ start: 0, end: 1 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const { start, end } = rangeRef.current;
    raw.set(end > start ? clamp01((y - start) / (end - start)) : 0);
  });

  const progress = useSpring(raw, { stiffness: 120, damping: 30 });
  return { rangeRef, progress, raw };
}

/** Set a measured progress range from the current scroll position. */
export function applyRange(
  rangeRef: RefObject<{ start: number; end: number }>,
  raw: MotionValue<number>,
  start: number,
  end: number,
): void {
  rangeRef.current = { start, end };
  raw.set(end > start ? clamp01((window.scrollY - start) / (end - start)) : 0);
}

/** Document-relative top of an element (its offset from the page top). */
export function documentTop(el: HTMLElement): number {
  return el.getBoundingClientRect().top + window.scrollY;
}
