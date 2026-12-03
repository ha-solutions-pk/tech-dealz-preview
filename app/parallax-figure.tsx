"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useMediaQuery, useMounted } from "./motion-helpers";

/* Accessory-strip parallax (motion spec §5.5): the image only, ±24px
   desktop / ±12px mobile, across the figure's cover progress. Captions
   and the honesty line never move.
   The image is rendered 48px taller than its overflow-hidden 4:3 frame
   (centred with -mt-6) so the ±24px travel never exposes a gap at the
   frame edges. Before mount (SSR / no-JS) the plain v2 <img> renders. */

export default function ParallaxFigure({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const yDesktop = useTransform(smooth, [0, 1], [24, -24]);
  const yMobile = useTransform(smooth, [0, 1], [12, -12]);

  if (!mounted || reduce) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={1600}
        height={1200}
        loading="lazy"
        className="block aspect-[4/3] h-auto w-full object-cover"
      />
    );
  }

  return (
    <div
      ref={frameRef}
      className="acc-parallax block aspect-[4/3] w-full overflow-hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src={src}
        alt={alt}
        width={1600}
        height={1200}
        loading="lazy"
        className="-mt-6 block h-[calc(100%+48px)] w-full object-cover"
        style={{ y: isDesktop ? yDesktop : yMobile }}
      />
    </div>
  );
}
