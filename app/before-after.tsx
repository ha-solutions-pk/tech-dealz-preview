"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import Reveal from "./reveal";
import {
  applyRange,
  documentTop,
  useMeasuredProgress,
  useMediaQuery,
  useMounted,
} from "./motion-helpers";

/* Before / After (motion spec §5.6) — dealt moment #2: a scroll-scrubbed
   wipe between the two matched illustrations (cracked → fixed).
   Desktop (≥768px): the section pins for +80vh (sticky heading + frame
   inside a measured wrapper). Mobile: no pin — the frame is sticky
   inside a 150vh wrapper (sticky, never a trap). Reduced motion / no-JS:
   the v2 side-by-side layout, both illustrations fully visible.
   The wipe is clip-path: inset() on the After image only (transform/
   opacity elsewhere); the divider rides the boundary via `left`, exactly
   as §5.6 specifies. The honesty caption is static and never covered. */

function BaHeading() {
  return (
    <Reveal>
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
          Before / after
        </p>
        <h2 className="mb-3 text-[26px] font-extrabold leading-[32px] tracking-[-0.02em] lg:text-4xl lg:leading-[44px]">
          Your device, like brand new.
        </h2>
      </div>
    </Reveal>
  );
}

function WipeFrame({
  clipX,
  dividerLeft,
}: {
  clipX: MotionValue<string>;
  dividerLeft: MotionValue<string>;
}) {
  return (
    <div className="ba-frame relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-ink-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/before-after-cracked.png"
        alt="Illustration of a laptop with a cracked screen"
        width={1792}
        height={1344}
        loading="lazy"
        className="absolute inset-0 block h-full w-full object-cover"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src="/images/before-after-fixed.png"
        alt="Illustration of a laptop with a fixed screen"
        width={1824}
        height={1376}
        loading="lazy"
        className="ba-wipe-after absolute inset-0 block h-full w-full object-cover"
        style={{ clipPath: clipX }}
      />
      <motion.div
        aria-hidden="true"
        className="ba-divider pointer-events-none absolute bottom-0 top-0 w-[2px] -translate-x-1/2 bg-accent"
        style={{ left: dividerLeft }}
      />
      <span className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
        Before
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
        After
      </span>
    </div>
  );
}

function WipeCaption() {
  return (
    <>
      <p className="mt-4 flex items-center justify-between gap-3 text-sm text-muted">
        <span>Before — Cracked screen</span>
        <span>After — Fixed screen</span>
      </p>
      <p className="mt-5 text-[13px] leading-5 text-muted">
        Illustrations — drawings of a cracked and a fixed screen, not photos
        of a real repair.
      </p>
    </>
  );
}

function useWipeValues(progress: MotionValue<number>) {
  const clipPct = useTransform(progress, [0, 1], [100, 0]);
  const clipX = useMotionTemplate`inset(0 0 0 ${clipPct}%)`;
  const dividerLeft = useTransform(progress, [0, 1], ["0%", "100%"]);
  return { clipX, dividerLeft };
}

function DesktopWipe() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [wrapperHeight, setWrapperHeight] = useState<number | null>(null);
  const { rangeRef, progress, raw } = useMeasuredProgress();
  const { clipX, dividerLeft } = useWipeValues(progress);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    if (!wrapper || !sticky) return;
    const measure = () => {
      const vh = window.innerHeight;
      setWrapperHeight(sticky.offsetHeight + 0.8 * vh);
      const top = documentTop(wrapper);
      applyRange(rangeRef, raw, top - 76, top + 0.8 * vh - 76);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sticky);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [rangeRef, raw]);

  return (
    <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
      <div
        ref={wrapperRef}
        style={wrapperHeight ? { height: wrapperHeight } : undefined}
        className="relative"
      >
        <div
          ref={stickyRef}
          className={wrapperHeight ? "sticky top-[76px]" : undefined}
        >
          <BaHeading />
          <WipeFrame clipX={clipX} dividerLeft={dividerLeft} />
          <WipeCaption />
        </div>
      </div>
    </section>
  );
}

function MobileWipe() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const { rangeRef, progress, raw } = useMeasuredProgress();
  const { clipX, dividerLeft } = useWipeValues(progress);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    if (!wrapper || !sticky) return;
    const measure = () => {
      const vh = window.innerHeight;
      const top = documentTop(wrapper);
      applyRange(
        rangeRef,
        raw,
        top - 76,
        top + 1.5 * vh - 76 - sticky.offsetHeight
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sticky);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [rangeRef, raw]);

  return (
    <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
      <BaHeading />
      <div ref={wrapperRef} className="relative h-[150vh]">
        <div ref={stickyRef} className="sticky top-[76px]">
          <WipeFrame clipX={clipX} dividerLeft={dividerLeft} />
          <WipeCaption />
        </div>
      </div>
    </section>
  );
}

/** v2 side-by-side layout — the SSR / no-JS / reduced-motion rendering. */
function SideBySide() {
  return (
    <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
      <BaHeading />
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        <Reveal className="h-full">
          <figure className="card-lift h-full overflow-hidden rounded-2xl border border-line bg-ink-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/before-after-cracked.png"
              alt="Illustration of a laptop with a cracked screen"
              width={1792}
              height={1344}
              loading="lazy"
              className="block h-auto w-full"
            />
            <figcaption className="flex items-center justify-between gap-3 px-5 py-4">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                Before
              </span>
              <span className="text-sm text-muted-dark">Cracked screen</span>
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={90} className="h-full">
          <figure className="card-lift h-full overflow-hidden rounded-2xl border border-line bg-ink-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/before-after-fixed.png"
              alt="Illustration of a laptop with a fixed screen"
              width={1824}
              height={1376}
              loading="lazy"
              className="block h-auto w-full"
            />
            <figcaption className="flex items-center justify-between gap-3 px-5 py-4">
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                After
              </span>
              <span className="text-sm text-muted-dark">Fixed screen</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
      <p className="mt-5 text-[13px] leading-5 text-muted">
        Illustrations — drawings of a cracked and a fixed screen, not photos
        of a real repair.
      </p>
    </section>
  );
}

export default function BeforeAfter() {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  /* Server HTML, no-JS and reduced motion all render side-by-side; the
     wipe only mounts when JS is running and motion is allowed. */
  if (!mounted || reduce) return <SideBySide />;
  if (isDesktop) return <DesktopWipe />;
  return <MobileWipe />;
}
