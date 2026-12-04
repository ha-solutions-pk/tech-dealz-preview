"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useMounted } from "./motion-helpers";

/* How it works progress line (motion spec §5.4): a 2px accent line behind
   the numbered circles that draws left → right (scaleX) as the steps
   section scrolls through the viewport. Desktop only — the mobile stack
   has no horizontal line to draw. Decorative: the steps read fully
   without it, and it is not rendered at all under reduced motion or
   without JS. */

export default function HowLine({ children }: { children: ReactNode }) {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative">
      {mounted && !reduce ? (
        <motion.div
          aria-hidden="true"
          className="hiw-line pointer-events-none absolute left-0 right-0 top-5 hidden h-[2px] origin-left bg-accent-text lg:block"
          style={{ scaleX }}
        />
      ) : null}
      {children}
    </div>
  );
}
