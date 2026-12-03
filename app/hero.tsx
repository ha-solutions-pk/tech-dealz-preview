"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  applyRange,
  documentTop,
  useMeasuredProgress,
  useMediaQuery,
} from "./motion-helpers";

/* Hero (motion spec §5.1) — dealt moment #1.
   Desktop (≥1024px): the hero pins for +60vh of scroll distance. The pin
   is CSS `sticky` inside a measured wrapper (wrapper height = hero height
   + 60vh, so the sticky duration is exactly 60vh); the scrub progress is
   measured from page scrollY over that same 60vh, spring-smoothed.
   Mobile: no pin — only a gentle exit fade. Reduced motion: static hero.
   The `.enter` load animations stay on the INNER elements; the scrub
   writes to motion wrappers around them (never two motion systems on
   one element). Copy below is verbatim from content/sitemap-and-copy.md. */

const WA = "https://wa.me/923324440702";
const PHONE = "0332 4440702";

export default function Hero() {
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [pinHeight, setPinHeight] = useState<number | null>(null);
  const { rangeRef, progress, raw } = useMeasuredProgress();

  /* Desktop scrub mappings (spec §5.1, p ∈ [0, 1] over the +60vh pin). */
  const textOpacity = useTransform(progress, [0, 0.5], [1, 0]);
  const textY = useTransform(progress, [0, 0.5], [0, -40]);
  const trustOpacity = useTransform(progress, [0, 0.3], [1, 0]);
  const artY = useTransform(progress, [0.25, 0.75], [0, -24]);
  const artScale = useTransform(progress, [0.25, 0.75], [1, 0.96]);
  const artOpacity = useTransform(progress, [0.25, 0.75], [1, 0]);
  const glowOpacity = useTransform(progress, [0.6, 1], [1, 0]);

  /* Mobile exit fade. The hero sits at the top of the page, so the spec's
     `cover` offset is degenerate here (progress would start mid-range at
     load); ["start start", "end start"] gives p = 0 at load instead. */
  const { scrollYProgress: mobileProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const mobileSpring = useSpring(mobileProgress, {
    stiffness: 120,
    damping: 30,
  });
  const mTextOpacity = useTransform(mobileSpring, [0, 0.8], [1, 0.4]);
  const mTextY = useTransform(mobileSpring, [0, 0.8], [0, -16]);
  const mArtY = useTransform(mobileSpring, [0, 1], [0, -12]);

  /* Measure the pin wrapper (desktop only). Without JS the wrapper has
     auto height and the hero is fully static — the no-JS fallback. */
  useEffect(() => {
    if (reduce || !isDesktop) {
      setPinHeight(null);
      return;
    }
    const wrapper = wrapperRef.current;
    const hero = heroRef.current;
    if (!wrapper || !hero) return;
    const measure = () => {
      const vh = window.innerHeight;
      setPinHeight(hero.offsetHeight + 0.6 * vh);
      const top = documentTop(wrapper);
      applyRange(rangeRef, raw, top, top + 0.6 * vh);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce, isDesktop, rangeRef, raw]);

  const textStyle = reduce
    ? undefined
    : isDesktop
      ? { opacity: textOpacity, y: textY }
      : { opacity: mTextOpacity, y: mTextY };
  const artStyle = reduce
    ? undefined
    : isDesktop
      ? { opacity: artOpacity, y: artY, scale: artScale }
      : { y: mArtY };
  const trustStyle =
    reduce || !isDesktop ? undefined : { opacity: trustOpacity };
  const glowStyle =
    reduce || !isDesktop ? undefined : { opacity: glowOpacity };

  return (
    <div
      ref={wrapperRef}
      style={pinHeight ? { height: pinHeight } : undefined}
      className="relative"
    >
      <section
        ref={heroRef}
        className={`hero-bg relative overflow-hidden text-white${
          pinHeight ? " lg:sticky lg:top-0" : ""
        }`}
      >
        <motion.div
          aria-hidden="true"
          style={glowStyle}
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72"
        >
          <div className="hero-glow h-full w-full rounded-full bg-accent opacity-[0.12] blur-3xl" />
        </motion.div>
        <div className="relative mx-auto max-w-[1120px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[55%_45%] lg:items-center">
            <motion.div style={textStyle}>
              <div>
                <p className="enter d1 mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
                  Laptop repair &amp; accessories · Rehmat Market, Wapda Town
                </p>
                <h1 className="enter d2 max-w-[560px] text-[34px] font-extrabold leading-10 tracking-[-0.02em] lg:text-[56px] lg:leading-[60px]">
                  <span className="block">Laptop fixed.</span>
                  <span className="block">Right here in</span>
                  <span className="block">
                    <span className="h1-underline">Wapda Town.</span>
                  </span>
                </h1>
                <p className="enter d3 mt-4 max-w-[480px] text-[17px] leading-7 text-muted-dark">
                  Laptop repair and accessories at Shop 24k, Usmania Tower,
                  Rehmat Market — message us on WhatsApp first, or walk in.
                </p>
                <div className="enter d4 mt-6 flex flex-col gap-3 lg:flex-row">
                  <a
                    href={WA}
                    className="btn-anim inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text transition-colors hover:bg-wa-hover"
                  >
                    WhatsApp {PHONE}
                  </a>
                  <a
                    href="#visit"
                    className="btn-anim inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-[22px] text-base font-bold text-white"
                  >
                    Visit the shop →
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div style={artStyle}>
              <div className="enter d3 relative overflow-hidden rounded-2xl border border-[#243247] bg-ink-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-repair.png"
                  alt="Illustration of a laptop being repaired, with tools on a bench"
                  width={1920}
                  height={1200}
                  className="hero-img block h-auto w-full"
                />
                <p className="px-5 pb-4 pt-1 text-center text-[13px] text-muted-dark">
                  Illustration — not a photo of the shop.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Trust strip — only the four verified facts */}
          <motion.div style={trustStyle}>
            <div className="enter d6 mt-8 grid grid-cols-2 gap-5 border-t border-card-border pt-5 lg:mt-12 lg:grid-cols-4">
              <div>
                <b className="block text-base text-white">
                  <span className="text-star">★</span> 4.9
                </b>
                <span className="text-sm text-muted-dark">
                  on MyKarigar (30 reviews)
                </span>
              </div>
              <div>
                <b className="block text-base text-white">Mon–Sun</b>
                <span className="text-sm text-muted-dark">1–11 PM</span>
              </div>
              <div>
                <b className="block text-base text-white">Rehmat Market</b>
                <span className="text-sm text-muted-dark">
                  Wapda Town, Lahore
                </span>
              </div>
              <div>
                <b className="block text-base text-white">{PHONE}</b>
                <span className="text-sm text-muted-dark">WhatsApp / Call</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
