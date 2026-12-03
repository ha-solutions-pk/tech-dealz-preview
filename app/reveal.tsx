"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useMounted } from "./motion-helpers";

/* Scroll reveal, motion spec §1/§5: one-shot, once, transform/opacity only.
   Implemented with motion `whileInView` (spec §7.1 option b): the hidden
   state is applied only after hydration, so server-rendered HTML has no
   hidden inline styles and the page is fully visible with JS disabled.
   Never run two motion systems on one element — this is the only reveal
   system on the page (the old IntersectionObserver version is gone). */

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

export default function Reveal({
  children,
  delay = 0,
  /* Optional per-breakpoint delay: the stagger step differs by grid width
     (spec §5.3/§5.4/§5.5), so sections pass their mobile step here. */
  mobileDelay,
  mobileMaxWidth = 640,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  mobileDelay?: number;
  mobileMaxWidth?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const mounted = useMounted();
  const isMobile = useMediaQuery(`(max-width: ${mobileMaxWidth}px)`);
  const effectiveDelay =
    isMobile && mobileDelay !== undefined ? mobileDelay : delay;

  /* Reduced motion: static, fully visible, no motion values computed.
     Mount gate: motion v12 renders `initial` styles into the SSR HTML,
     so a bare whileInView would still hide content with JS disabled
     (verified: 55× `opacity:0` in out/index.html before this gate).
     The server HTML and the first client render are therefore plain,
     fully visible elements; the motion reveal only mounts after
     hydration, when JS is known to be running. No reveal-wrapped
     element is above the fold at load, so the swap is invisible. */
  if (!mounted || reduce) {
    if (as === "li") {
      return <li className={className}>{children}</li>;
    }
    return <div className={className}>{children}</div>;
  }

  const transition = {
    duration: 0.7,
    delay: effectiveDelay / 1000,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  if (as === "li") {
    return (
      <motion.li
        className={className}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={transition}
      >
        {children}
      </motion.li>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
