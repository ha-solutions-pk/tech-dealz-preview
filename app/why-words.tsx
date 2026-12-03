"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useMounted } from "./motion-helpers";

/* Why Tech Dealz paragraph (motion spec §5.7): word-by-word opacity
   scrub, 0.15 → 1, no blur, no rotation. Progress is measured on the
   paragraph element itself, so it works on mobile where the paragraph is
   taller than the viewport. Before mount (SSR / no-JS) and under reduced
   motion the plain, fully opaque paragraph renders. */

const TEXT =
  "Tech Dealz is a repair shop in Rehmat Market, Wapda Town, run by Muhammad Arsal. We repair every type of laptop problem — screen, battery, keyboard, motherboard, and more — and we keep laptop and mobile accessories in the shop. Diagnosis is free, and you can walk in any day from 1 to 11 PM.";

const WORDS = TEXT.split(" ");

export default function WhyWords() {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  /* Word count is a module-level constant, so the hook order is stable. */
  const opacities = WORDS.map((_, i) =>
    useTransform(
      smooth,
      [i / WORDS.length, (i + 1) / WORDS.length],
      [0.15, 1]
    )
  );

  const className = "mb-4 max-w-[640px] text-base leading-[26px] text-muted";

  if (!mounted || reduce) {
    return <p className={className}>{TEXT}</p>;
  }

  return (
    <p ref={ref} className={`why-words ${className}`}>
      {WORDS.map((word, i) => (
        <motion.span key={`${word}-${i}`} style={{ opacity: opacities[i] }}>
          {word}{" "}
        </motion.span>
      ))}
    </p>
  );
}
