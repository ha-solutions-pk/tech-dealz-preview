"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useMounted } from "./motion-helpers";

/* Global chrome (motion spec §4.0/§4.1). */

const WA = "https://wa.me/923324440702";
const TEL = "tel:+923324440702";

const NAV = [
  { href: "#repairs", label: "Repairs" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#shop", label: "Shop" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Visit us" },
];

/** §4.0 — 3px accent scroll-progress bar, scaleX only, fixed top, z-20.
 *  Rendered only after mount (JS-rendered; absent with JS disabled) and
 *  never rendered under reduced motion. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const mounted = useMounted();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  if (!mounted || reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress fixed left-0 top-0 z-20 h-[3px] w-full origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}

/** §4.1 — slim sticky header. After scrollY > 8 a subtle box-shadow is
 *  toggled via a class (useMotionValueEvent — no re-render per scroll
 *  event beyond the one toggle). No shrink, no hide-on-scroll. */
export function SiteHeader() {
  const { scrollY } = useScroll();
  const [shadow, setShadow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShadow(y > 8));

  return (
    <header
      className={`sticky top-0 z-10 border-b border-card-border bg-ink${
        shadow ? " header-scrolled" : ""
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between px-5 lg:h-[68px] lg:px-8">
        <a
          href="#home"
          className="text-xl font-extrabold tracking-[-0.02em] text-white"
        >
          Tech <span className="text-accent">Dealz</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[15px] text-muted-dark transition-colors hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={TEL}
            className="btn-anim hidden min-h-11 items-center justify-center rounded-xl border border-white/40 px-4 text-[15px] font-bold text-white lg:inline-flex"
          >
            Call
          </a>
          <a
            href={WA}
            className="btn-anim inline-flex min-h-11 items-center justify-center rounded-xl bg-whatsapp px-4 text-[15px] font-bold text-wa-text transition-colors hover:bg-wa-hover"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
