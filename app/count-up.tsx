"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useMounted } from "./motion-helpers";

/* Reviews count-up (motion spec §5.8, optional polish): the "4.9" counts
   0.0 → 4.9 over 0.9s with easeOut when the card enters view. It counts
   to the verified figure only. Before mount (SSR / no-JS) and under
   reduced motion the static "4.9" renders.
   Note: motion's useInView did not fire for this element in this build
   (value stayed 0.0 in view — see motion-build-report.md), so the trigger
   is a plain IntersectionObserver, the same proven pattern the old
   reveal.tsx used. */

export default function CountUp() {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => v.toFixed(1));

  useEffect(() => {
    if (!mounted || reduce) return;
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      value.set(4.9);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate(value, 4.9, { duration: 0.9, ease: "easeOut" });
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted, reduce, value]);

  if (!mounted || reduce) return <>4.9</>;
  return <motion.span ref={ref}>{text}</motion.span>;
}
