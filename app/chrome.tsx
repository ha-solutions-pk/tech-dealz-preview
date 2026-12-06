"use client";

import { ArrowIcon } from "./design-icons";
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useMounted } from "./motion-helpers";

/* Global chrome (motion spec §4.0/§4.1; theme-spec §8). */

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

/** §4.1 — slim sticky header, 56px mobile / 72px desktop, ink ground,
 *  hairline from first paint. Wordmark left, nav words centred,
 *  Call (desktop only) + WhatsApp right. After scrollY > 8 a subtle
 *  box-shadow is toggled via a class (useMotionValueEvent — no re-render
 *  per scroll event beyond the one toggle). No shrink, no hide-on-scroll. */
export function SiteHeader() {
  const { scrollY } = useScroll();
  const [shadow, setShadow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShadow(y > 8));

  return (
    <header
      className={`site-header sticky top-0 z-10 border-b border-line-dark bg-ink${
        shadow ? " header-scrolled" : ""
      }`}
    >
      <div className="shell flex h-[76px] items-center justify-between">
        <a href="#home" className="wordmark" aria-label="Tech Dealz — home">
          <span className="brand-symbol" aria-hidden="true">
            t<ArrowIcon />
          </span>
          tech<span>dealz</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="link-draw text-[15px] font-medium text-muted-dark transition-colors hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close ×" : "Menu +"}
          </button>
          <a
            href={TEL}
            className="btn-anim hidden min-h-12 items-center justify-center rounded-[2px] border border-white/40 px-4 text-[15px] font-medium text-white lg:inline-flex"
          >
            Call
          </a>
          <a
            href={WA}
            className="btn-anim inline-flex min-h-12 items-center justify-center rounded-[2px] bg-whatsapp px-4 text-[15px] font-medium text-wa-text transition-colors hover:bg-wa-hover"
          >
            WhatsApp
          </a>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>
              {n.label}
              <ArrowIcon />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/** Theme-spec §8 — phone action bar, mobile only (<640px), fixed to the
 *  foot: WhatsApp (primary) + Call (secondary), each 48px tall, paper
 *  ground with a 1px top hairline, z-20. Shown only once the hero's CTAs
 *  have scrolled off the top, hidden again while the Visit-us buttons
 *  are on screen (IntersectionObserver on the hero CTA row and the
 *  Visit card). Without JS the bar is absent (mounted gate); under
 *  reduced motion it is hidden by CSS. While shown, bottom padding
 *  equal to the bar height + safe-area is added to the page so it never
 *  covers the footer legal line. Desktop: no bar. */
export function PhoneActionBar() {
  const reduce = useReducedMotion();
  const mounted = useMounted();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!mounted || reduce) return;
    const heroCtas = document.getElementById("hero-ctas");
    const visitCard = document.getElementById("visit-card");
    if (!heroCtas || !visitCard) return;
    const anatomy = document.getElementById("laptop-diagram");
    let anatomyVisible = false;
    let heroVisible = true;
    let visitVisible = false;
    const update = () =>
      setShow(!heroVisible && !visitVisible && !anatomyVisible);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroCtas) heroVisible = entry.isIntersecting;
          if (entry.target === visitCard) visitVisible = entry.isIntersecting;
          if (entry.target === anatomy) anatomyVisible = entry.isIntersecting;
        }
        update();
      },
      { threshold: 0 },
    );
    io.observe(heroCtas);
    io.observe(visitCard);
    if (anatomy) io.observe(anatomy);
    return () => io.disconnect();
  }, [mounted, reduce]);

  /* Bottom padding only while the bar is shown (and only on mobile,
     where the bar itself renders). */
  useEffect(() => {
    if (!show || !mounted) return;
    if (!window.matchMedia("(max-width: 639px)").matches) return;
    document.body.style.paddingBottom =
      "calc(72px + env(safe-area-inset-bottom))";
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [show, mounted]);

  if (!mounted || reduce) return null;
  return (
    <div
      className={`phone-action-bar fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper px-6 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 sm:hidden ${
        show ? "" : "pointer-events-none translate-y-full"
      }`}
      style={{ transition: "transform 0.2s ease" }}
      aria-hidden={!show}
    >
      <div className="flex gap-3">
        <a
          href={WA}
          tabIndex={show ? 0 : -1}
          className="btn-anim inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-[2px] bg-whatsapp px-4 text-base font-medium text-wa-text transition-colors hover:bg-wa-hover"
        >
          WhatsApp
        </a>
        <a
          href={TEL}
          tabIndex={show ? 0 : -1}
          className="btn-anim inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-[2px] border border-text px-4 text-base font-medium text-text"
        >
          Call
        </a>
      </div>
    </div>
  );
}
