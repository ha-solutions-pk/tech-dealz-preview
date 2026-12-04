"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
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

const WA = "https://wa.me/923324440702";

/* Phase 9.1 — interactive laptop diagram, scroll-scrubbed explode +
   click-to-zoom.
   The exploded render (public/images/laptop-exploded.png) is sliced into
   5 layer strips (public/images/laptop-layer-*.png) at the dark gaps
   between components. The strips tile exactly back to the original
   (verified: the exploded composite is pixel-identical to the source).
   At scrub progress 0 the strips overlap into a packed, complete laptop;
   progress 1 is the full exploded stack. The explode is scroll-driven
   (pinned on desktop, sticky 150vh scrub on mobile — the Before/After
   wipe pattern, motion-spec §5.6). Clicking a part zooms its layer: the
   layer scales up and tilts toward the viewer while the detail panel
   updates; clicking the same part again, another part, or the close
   control returns to the exploded stack.
   Parts are the 10 physical repairs from the copy file
   (content/sitemap-and-copy.md §5); symptom + fix text is verbatim.
   Positions are % of the exploded render (1920×1280). RAM / SSD / battery
   dots sit on the parts themselves — their Phase 9 positions were just
   above the parts, in the motherboard strip, so each dot now travels
   with its own layer. Software / Windows install, data recovery and
   diagnostics are not parts on the diagram — they are named in the line
   under it. */

const IMG_W = 1920;
const IMG_H = 1280;

type Layer = {
  id: string;
  src: string;
  y0: number; // strip top, image px
  h: number; // strip height, image px
  dy: number; // assembled translate y, image px (scrub progress 0)
  dx: number; // assembled translate x, image px
  fadeAt: number; // scrub progress at which this layer's dots fade in
};

/* dy/dx are measured from the source render (research/phase91/
   strips.json): content tops align to 443 + 6px per layer so the stack
   reads as a closed laptop, content centres align to the keyboard deck's
   centre-x (base +20px right so the RAM tucks behind the deck). */
const LAYERS: Layer[] = [
  { id: "lid", src: "/images/laptop-layer-lid.png", y0: 0, h: 190, dy: 407, dx: 0, fadeAt: 0 },
  { id: "display", src: "/images/laptop-layer-display.png", y0: 190, h: 170, dy: 259, dx: -3, fadeAt: 0.3 },
  { id: "keyboard", src: "/images/laptop-layer-keyboard.png", y0: 360, h: 248, dy: 95, dx: 0, fadeAt: 0.25 },
  { id: "motherboard", src: "/images/laptop-layer-motherboard.png", y0: 608, h: 240, dy: -147, dx: 10, fadeAt: 0.2 },
  { id: "base", src: "/images/laptop-layer-base.png", y0: 848, h: 432, dy: -381, dx: 12, fadeAt: 0.2 },
];

type Part = {
  id: string;
  num: number;
  title: string;
  symptom: string;
  fix: string;
  icon: string;
  layer: string;
  x: number; // % of the full render width
  y: number; // % of the full render height
};

const PARTS: Part[] = [
  {
    id: "screen",
    num: 1,
    title: "Screen repair",
    symptom:
      "Cracked, flickering, or black screen — or lines across the display.",
    fix: "We fit a replacement screen and check the display, hinges, and camera before handing it back.",
    icon: "/icons/repair-screen.svg",
    layer: "lid",
    x: 38,
    y: 7,
  },
  {
    id: "panel",
    num: 2,
    title: "Panel change",
    symptom: "The display is damaged and needs a new panel.",
    fix: "We replace the full display panel and test brightness and colours before handing it back.",
    icon: "/icons/repair-panel.svg",
    layer: "display",
    x: 62,
    y: 18,
  },
  {
    id: "keyboard",
    num: 3,
    title: "Keyboard replacement",
    symptom: "Keys missing, stuck, or typing the wrong letters.",
    fix: "We replace the keyboard and test every key before handing it back.",
    icon: "/icons/repair-keyboard.svg",
    layer: "keyboard",
    x: 40,
    y: 31,
  },
  {
    id: "motherboard",
    num: 4,
    title: "Motherboard repair",
    symptom: "Won't turn on, no power, or shuts down for no reason.",
    fix: "We diagnose the board, repair or replace the faulty part, and test power-on before handing it back.",
    icon: "/icons/repair-motherboard.svg",
    layer: "motherboard",
    x: 55,
    y: 49,
  },
  {
    id: "ram",
    num: 5,
    title: "RAM",
    symptom: "Slow, freezing, or can't keep up with your work.",
    fix: "We fit more RAM to speed the laptop up — message us on WhatsApp to ask what fits your laptop.",
    icon: "/icons/repair-ram.svg",
    layer: "base",
    x: 35,
    y: 72,
  },
  {
    id: "ssd",
    num: 6,
    title: "SSD",
    symptom: "Slow to start, or the drive has failed.",
    fix: "We fit a new SSD for faster start-up and more storage — message us on WhatsApp to ask what fits your laptop.",
    icon: "/icons/repair-ssd.svg",
    layer: "base",
    x: 68,
    y: 73,
  },
  {
    id: "battery",
    num: 7,
    title: "Battery replacement",
    symptom:
      "Dies quickly, only works while plugged in, or the battery is swollen.",
    fix: "We fit a new battery and check charging and backup before handing it back.",
    icon: "/icons/repair-battery.svg",
    layer: "base",
    x: 45,
    y: 79,
  },
  {
    id: "charging-port",
    num: 8,
    title: "Charging port repair",
    symptom:
      "Loose charger, only charges at an angle, or not charging at all.",
    fix: "We repair or replace the charging port and check it holds the charger firmly.",
    icon: "/icons/repair-charging-port.svg",
    layer: "base",
    x: 74,
    y: 82,
  },
  {
    id: "hdd",
    num: 9,
    title: "HDD",
    symptom: "Old hard drive failing, noisy, or full.",
    fix: "We replace the failing hard drive with a new one.",
    icon: "/icons/repair-hdd.svg",
    layer: "base",
    x: 36,
    y: 86,
  },
  {
    id: "body",
    num: 10,
    title: "Body change",
    symptom: "Cracked, bent, or broken laptop body.",
    fix: "We replace the damaged body parts and refit the screen, keyboard, and ports.",
    icon: "/icons/repair-body.svg",
    layer: "base",
    x: 58,
    y: 90,
  },
];

type ZoomState = { part: Part; tx: number; ty: number } | null;

/* Dot position inside its strip, as % of the strip height. */
function topInStrip(part: Part, layer: Layer): number {
  return (((part.y / 100) * IMG_H - layer.y0) / layer.h) * 100;
}

function DiagramHeading() {
  return (
    <Reveal>
      <h2 className="mb-3 text-[24px] font-normal leading-[30px] tracking-[-0.025em] lg:text-[32px] lg:leading-[40px]">
        See what&rsquo;s inside your laptop.
      </h2>
      <p className="mb-8 max-w-[640px] text-base leading-[26px] text-text lg:mb-12">
        Scroll to take it apart, then tap a part to see the problem it
        causes and how we fix it.
      </p>
    </Reveal>
  );
}

function DetailPanel({
  selected,
  zoomed,
  onCloseZoom,
}: {
  selected: Part;
  zoomed: ZoomState;
  onCloseZoom: () => void;
}) {
  return (
    <Reveal delay={120}>
      <div
        aria-live="polite"
        className="flex h-full flex-col border border-line bg-card p-6 lg:p-8"
      >
        <p className="mb-3 text-[13px] font-medium leading-4 text-muted">
          Part {selected.num} of 10
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={selected.icon}
          alt=""
          width={20}
          height={20}
          loading="lazy"
          className="mb-3 h-5 w-5"
        />
        <h3 className="mb-1.5 text-[18px] font-medium leading-[26px] lg:text-[20px] lg:leading-[28px]">
          {selected.title}
        </h3>
        <p className="mb-2 text-base leading-[26px] text-text">
          {selected.symptom}
        </p>
        <p className="mb-3.5 flex-1 text-base leading-[26px] text-text">
          {selected.fix}
        </p>
        <a
          href={WA}
          className="link-draw inline-flex min-h-11 items-center self-start text-base font-medium text-accent-text"
        >
          Ask on WhatsApp →
        </a>
        {zoomed && (
          <button
            type="button"
            onClick={onCloseZoom}
            className="mt-2 inline-flex min-h-11 items-center self-start text-base font-medium text-accent-text"
          >
            ← Back to the full laptop
          </button>
        )}
      </div>
    </Reveal>
  );
}

function PartDot({
  part,
  layer,
  active,
  zoomed,
  onClick,
}: {
  part: Part;
  layer: Layer;
  active: boolean;
  zoomed: ZoomState;
  onClick: (part: Part) => void;
}) {
  const isZoomed = zoomed?.part.id === part.id;
  return (
    <button
      type="button"
      onClick={() => onClick(part)}
      aria-pressed={active}
      aria-label={`${part.title} — part ${part.num} of 10`}
      className="dot-in absolute flex h-11 w-11 items-center justify-center"
      style={{
        left: `calc(${part.x}% - 22px)`,
        top: `calc(${topInStrip(part, layer)}% - 22px)`,
        transform:
          isZoomed && zoomed
            ? `translate(${zoomed.tx}px, ${zoomed.ty}px)`
            : undefined,
        transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full text-[15px] font-medium shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition-colors ${
          active
            ? "bg-white text-ink ring-2 ring-accent"
            : "bg-accent text-ink hover:bg-white"
        }`}
      >
        {part.num}
      </span>
    </button>
  );
}

/* One layer strip in the scrubbed (scroll-driven) diagram. The outer
   motion.div carries the scroll translate; the inner div carries the
   click-to-zoom transform (scale + tilt toward the viewer) on a CSS
   transition — two systems, two elements, never mixed on one. Dots are
   children of the outer div so they travel with the strip but never
   scale with the zoom; they take the same zoom translate so they stay
   on their part. */
function LayerStrip({
  layer,
  index,
  progress,
  zoom,
  selected,
  onDotClick,
  dotsVisible,
}: {
  layer: Layer;
  index: number;
  progress: MotionValue<number>;
  zoom: ZoomState;
  selected: Part;
  onDotClick: (part: Part) => void;
  dotsVisible: boolean;
}) {
  const yPct = (layer.dy / layer.h) * 100;
  const xPct = (layer.dx / IMG_W) * 100;
  const y = useTransform(progress, [0, 1], [`${yPct}%`, "0%"]);
  const x = useTransform(progress, [0, 1], [`${xPct}%`, "0%"]);
  const isZoomed = zoom?.part.layer === layer.id;
  const zoomPart = isZoomed && zoom ? zoom.part : null;
  const rotateY = zoomPart ? (50 - zoomPart.x) * 0.12 : 0;
  const parts = PARTS.filter((p) => p.layer === layer.id);
  return (
    <motion.div
      className="absolute left-0 w-full [perspective:1000px] transition-opacity duration-500"
      style={{
        top: `${(layer.y0 / IMG_H) * 100}%`,
        height: `${(layer.h / IMG_H) * 100}%`,
        x,
        y,
        zIndex: isZoomed ? 10 : LAYERS.length - index,
        opacity: zoom && !isZoomed ? 0.35 : 1,
      }}
    >
      <div
        className="laptop-layer-zoom h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={
          isZoomed && zoom && zoomPart
            ? {
                transform: `translate(${zoom.tx}px, ${zoom.ty}px) scale(1.55) rotateX(10deg) rotateY(${rotateY}deg)`,
                transformOrigin: `${zoomPart.x}% ${topInStrip(zoomPart, layer)}%`,
              }
            : undefined
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={layer.src}
          alt=""
          width={IMG_W}
          height={layer.h}
          loading="lazy"
          draggable={false}
          className="block h-full w-full"
        />
      </div>
      {dotsVisible &&
        parts.map((p) => (
          <PartDot
            key={p.id}
            part={p}
            layer={layer}
            active={selected.id === p.id}
            zoomed={zoom}
            onClick={onDotClick}
          />
        ))}
    </motion.div>
  );
}

/* The scrubbed diagram frame: layer strips + dots + pointer parallax
   tilt (Phase 9, desktop fine-pointer only). Owns the scrub progress
   (passed in), the dot fade-in thresholds, the frame-size measurement
   the zoom translate is computed from, and the click-to-zoom handler. */
function DiagramFrame({
  progress,
  selected,
  onSelect,
  zoom,
  onZoom,
}: {
  progress: MotionValue<number>;
  selected: Part;
  onSelect: (part: Part) => void;
  zoom: ZoomState;
  onZoom: (z: ZoomState) => void;
}) {
  const reduce = useReducedMotion();
  const mounted = useMounted();
  const frameRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });
  const [visibleLayers, setVisibleLayers] = useState<Set<string>>(
    () => new Set(["lid"])
  );

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const measure = () =>
      setFrameSize({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* A resize invalidates the zoom translate (computed from the frame
     size at click time) — drop back to the exploded stack. */
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  useEffect(() => {
    if (zoomRef.current) onZoom(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameSize.w, frameSize.h]);

  /* Dots fade in per layer as the scrub separates it. State updates
     only on threshold crossings, never per scroll frame. */
  useEffect(() => {
    const p = progress.get();
    const next = new Set<string>();
    for (const l of LAYERS) if (p >= l.fadeAt) next.add(l.id);
    setVisibleLayers(next);
  }, [progress]);
  useMotionValueEvent(progress, "change", (p) => {
    const next = new Set<string>();
    for (const l of LAYERS) if (p >= l.fadeAt) next.add(l.id);
    setVisibleLayers((prev) => {
      if (prev.size === next.size) {
        let same = true;
        next.forEach((id) => {
          if (!prev.has(id)) same = false;
        });
        if (same) return prev;
      }
      return next;
    });
  });

  /* 3D feel — subtle pointer parallax tilt, desktop only, transform
     only, spring-smoothed. Never created under reduced motion, on
     touch, or before hydration (mount gate, same as reveal.tsx). */
  const tilt = mounted && !reduce && finePointer;
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [4, -4]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-4, 4]), {
    stiffness: 150,
    damping: 20,
  });

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!tilt || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  function onPointerLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  function onDotClick(part: Part) {
    onSelect(part);
    if (reduce) return;
    if (zoom && zoom.part.id === part.id) {
      onZoom(null);
      return;
    }
    const p = progress.get();
    const w = frameSize.w;
    const h = frameSize.h;
    if (!w || !h) {
      onZoom({ part, tx: 0, ty: 0 });
      return;
    }
    const layer = LAYERS.find((l) => l.id === part.layer)!;
    const partXpx =
      ((part.x / 100) * IMG_W + layer.dx * (1 - p)) * (w / IMG_W);
    const partYpx =
      (((part.y / 100) * IMG_H + layer.dy * (1 - p)) * h) / IMG_H;
    /* Move the part 55% of the way to the frame centre; the scale and
       tilt are centred on the part itself, so it stays put under them. */
    const tx = (w / 2 - partXpx) * 0.55;
    const ty = (h / 2 - partYpx) * 0.55;
    onZoom({ part, tx, ty });
  }

  return (
    <motion.div
      ref={frameRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={
        tilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
          : undefined
      }
      /* Frame ground is the render's own background (#09131E) so strip
         edges are invisible wherever a strip ends mid-frame. */
      className="laptop-diagram-tilt relative aspect-[3/2] overflow-hidden border border-line-dark bg-[#09131E]"
    >
      {LAYERS.map((layer, i) => (
        <LayerStrip
          key={layer.id}
          layer={layer}
          index={i}
          progress={progress}
          zoom={zoom}
          selected={selected}
          onDotClick={onDotClick}
          dotsVisible={visibleLayers.has(layer.id)}
        />
      ))}
    </motion.div>
  );
}

/* Static rendering — server HTML, no-JS, and reduced motion: the strips
   at their exploded positions (which tile exactly to the original
   render), all dots visible, clicks update the panel, no scrub, no zoom. */
function StaticFrame({
  selected,
  onSelect,
}: {
  selected: Part;
  onSelect: (part: Part) => void;
}) {
  return (
    <div className="relative aspect-[3/2] overflow-hidden border border-line-dark bg-[#09131E]">
      {LAYERS.map((layer, i) => {
        const parts = PARTS.filter((p) => p.layer === layer.id);
        return (
          <div
            key={layer.id}
            className="absolute left-0 w-full"
            style={{
              top: `${(layer.y0 / IMG_H) * 100}%`,
              height: `${(layer.h / IMG_H) * 100}%`,
              zIndex: LAYERS.length - i,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={layer.src}
              alt=""
              width={IMG_W}
              height={layer.h}
              loading="lazy"
              draggable={false}
              className="block h-full w-full"
            />
            {parts.map((p) => (
              <PartDot
                key={p.id}
                part={p}
                layer={layer}
                active={selected.id === p.id}
                zoomed={null}
                onClick={onSelect}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function StaticDiagram({
  selected,
  onSelect,
}: {
  selected: Part;
  onSelect: (part: Part) => void;
}) {
  return (
    <section
      id="laptop-diagram"
      className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
    >
      <div className="mx-auto w-[min(100%-48px,1200px)] lg:w-[min(100%-240px,1200px)]">
        <DiagramHeading />
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <Reveal>
            <StaticFrame selected={selected} onSelect={onSelect} />
          </Reveal>
          <DetailPanel
            selected={selected}
            zoomed={null}
            onCloseZoom={() => {}}
          />
        </div>
        <p className="mt-5 text-sm leading-5 text-muted">
          Software, data recovery and diagnostics don&rsquo;t sit on the
          diagram — they&rsquo;re in the repair list above.
        </p>

        {/* No-JS fallback: the server HTML already shows the exploded
            stack and the Screen panel; this list makes every part
            reachable without JavaScript (hotspot buttons do nothing
            with JS off). */}
        <noscript>
          <div className="mt-6 border border-line bg-card p-6">
            <p className="mb-3 text-base font-medium text-text">
              Every part we repair:
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {PARTS.map((p) => (
                <li key={p.id}>
                  <a
                    href={WA}
                    className="inline-flex min-h-11 items-center text-base font-medium text-accent-text"
                  >
                    {p.num}. {p.title} →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </noscript>
      </div>
    </section>
  );
}

type SharedProps = {
  selected: Part;
  onSelect: (part: Part) => void;
  zoom: ZoomState;
  onZoom: (z: ZoomState) => void;
};

/* Desktop (≥768px): pinned scrub — the heading + diagram + panel pin
   for +80vh of scroll distance (the Before/After wipe pattern). */
function DesktopExplode({ selected, onSelect, zoom, onZoom }: SharedProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [wrapperHeight, setWrapperHeight] = useState<number | null>(null);
  const { rangeRef, progress, raw } = useMeasuredProgress();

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
    <section
      id="laptop-diagram"
      className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
    >
      <div className="mx-auto w-[min(100%-48px,1200px)] lg:w-[min(100%-240px,1200px)]">
        <div
          ref={wrapperRef}
          style={wrapperHeight ? { height: wrapperHeight } : undefined}
          className="relative"
        >
          <div
            ref={stickyRef}
            className={wrapperHeight ? "sticky top-[76px]" : undefined}
          >
            <DiagramHeading />
            <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
              <DiagramFrame
                progress={progress}
                selected={selected}
                onSelect={onSelect}
                zoom={zoom}
                onZoom={onZoom}
              />
              <DetailPanel
                selected={selected}
                zoomed={zoom}
                onCloseZoom={() => onZoom(null)}
              />
            </div>
            <p className="mt-5 text-sm leading-5 text-muted">
              Software, data recovery and diagnostics don&rsquo;t sit on the
              diagram — they&rsquo;re in the repair list above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Mobile: no pin — the frame is sticky inside a 150vh wrapper (the
   wipe pattern), the detail panel sits below the scrub so it is never
   cut off on a short screen. */
function MobileExplode({ selected, onSelect, zoom, onZoom }: SharedProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const { rangeRef, progress, raw } = useMeasuredProgress();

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
    <section
      id="laptop-diagram"
      className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
    >
      <div className="mx-auto w-[min(100%-48px,1200px)] lg:w-[min(100%-240px,1200px)]">
        <DiagramHeading />
        <div ref={wrapperRef} className="relative h-[150vh]">
          <div ref={stickyRef} className="sticky top-[76px]">
            <DiagramFrame
              progress={progress}
              selected={selected}
              onSelect={onSelect}
              zoom={zoom}
              onZoom={onZoom}
            />
          </div>
        </div>
        <div className="mt-6">
          <DetailPanel
            selected={selected}
            zoomed={zoom}
            onCloseZoom={() => onZoom(null)}
          />
        </div>
        <p className="mt-5 text-sm leading-5 text-muted">
          Software, data recovery and diagnostics don&rsquo;t sit on the
          diagram — they&rsquo;re in the repair list above.
        </p>
      </div>
    </section>
  );
}

export default function LaptopDiagram() {
  const [selected, setSelected] = useState<Part>(PARTS[0]);
  const [zoom, setZoom] = useState<ZoomState>(null);
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  /* Reduced motion never zooms; clear a stale zoom if the preference
     changes while one is active. */
  useEffect(() => {
    if (reduce) setZoom(null);
  }, [reduce]);

  /* Server HTML, no-JS and reduced motion all render the static
     exploded stack; the scrub only mounts when JS is running and
     motion is allowed. */
  if (!mounted || reduce) {
    return <StaticDiagram selected={selected} onSelect={setSelected} />;
  }
  if (isDesktop) {
    return (
      <DesktopExplode
        selected={selected}
        onSelect={setSelected}
        zoom={zoom}
        onZoom={setZoom}
      />
    );
  }
  return (
    <MobileExplode
      selected={selected}
      onSelect={setSelected}
      zoom={zoom}
      onZoom={setZoom}
    />
  );
}
