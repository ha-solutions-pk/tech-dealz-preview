"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  useMotionValue,
  useReducedMotion,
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
import { PARTS, WA, type Part, type ZoomState } from "./laptop-parts";
import type { Laptop3DProps } from "./laptop-3d";

/* Phase 10 — REAL 3D laptop diagram (Three.js, app/laptop-3d.tsx).
   Replaces the Phase 9/9.2 strip-based diagram. The user chose the
   real-3D route (4 Dec 2026 13:47 PKT: "Build the real 3D diagram
   instead") over the generated-render rebuild; Phase 9.2 is
   superseded and its closed-laptop image is no longer used.
   The user rejected the 9.1 scroll version (4 Dec 2026 13:02 PKT):
   the assembled first view did not look like a packed complete
   laptop, scrolling made the layers look like images stretching far
   away, and the page scrolled past before the laptop was fully open.
   The 3D scene answers each complaint:
   1. COMPLETE LAPTOP FIRST. The scene opens on the real closed
      laptop (lid shut) — nothing visible except the closed laptop.
   2. BOUNDED SPACING. Scroll opens the lid on its hinge first, then
      the parts lift out with capped heights; the fully exploded stack
      fits the frame with margins at 390px and 1440px, constant scale,
      no part leaving the frame.
   3. PIN UNTIL FULLY OPEN. The scrub runs over 2.5 viewport heights
      and the pin holds 0.3vh past progress 1.0; the explode completes
      at progress 0.85, so the laptop sits fully open, pinned, before
      the page moves on (desktop pinned, mobile sticky — the Phase 6
      wipe pattern).
   Clicking a part zooms the camera toward it and tilts it toward the
   viewer; other parts dim; the detail panel updates with the verbatim
   copy. Hotspots are HTML buttons projected from the 3D part
   positions (44px, aria-pressed, focus ring).
   Parts are the 10 physical repairs from the copy file
   (content/sitemap-and-copy.md §5); symptom + fix text is verbatim.
   Software / Windows install, data recovery and diagnostics are not
   parts on the diagram — they are named in the line under it.
   The strip-based exploded stack is kept as the poster (shown while
   the 3D component loads) and as the server HTML / no-JS / WebGL-
   failure fallback. */

const IMG_W = 1920;
const IMG_H = 1280;

/* Pin: scrub over 2.5vh of scrolling, wrapper 0.3vh taller so the
   fully-open stack holds, pinned, after progress reaches 1.0. */
const SCRUB_VH = 2.5;
const HOLD_VH = 0.3;

type Layer = {
  id: string;
  src: string;
  y0: number; // strip top at the exploded position, image px
  h: number; // strip height, image px
};

/* Strip geometry from the source render (research/phase91/
   strips.json). The five strips tile exactly to the original
   exploded render. */
const LAYERS: Layer[] = [
  { id: "lid", src: "/images/laptop-layer-lid.png", y0: 0, h: 190 },
  { id: "display", src: "/images/laptop-layer-display.png", y0: 190, h: 170 },
  { id: "keyboard", src: "/images/laptop-layer-keyboard.png", y0: 360, h: 248 },
  { id: "motherboard", src: "/images/laptop-layer-motherboard.png", y0: 608, h: 240 },
  { id: "base", src: "/images/laptop-layer-base.png", y0: 848, h: 432 },
];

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
  onClick,
  interactive = true,
}: {
  part: Part;
  layer: Layer;
  active: boolean;
  onClick: (part: Part) => void;
  interactive?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onClick(part)}
      aria-pressed={active}
      aria-label={`${part.title} — part ${part.num} of 10`}
      aria-hidden={interactive ? undefined : true}
      tabIndex={interactive ? 0 : -1}
      className="dot-in pointer-events-auto absolute flex h-11 w-11 items-center justify-center"
      style={{
        left: `calc(${part.x}% - 22px)`,
        top: `calc(${topInStrip(part, layer)}% - 22px)`,
        pointerEvents: interactive ? "auto" : "none",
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

/* Static rendering — server HTML, no-JS, and the 3D poster: the
   strips at their exploded positions (which tile exactly to the
   original render), all dots visible, clicks update the panel. */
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
                onClick={onSelect}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

/* The diagram frame: the 3D scene, lazy-imported so the page renders
   first (the strip-based exploded stack is the poster until the
   scene is ready). The import runs in an effect, so the server HTML
   is the static stack — no-JS keeps it. If the import fails, the
   poster stays; if WebGL or a model fails, the scene falls back to
   the poster itself. */
function DiagramFrame({
  progress,
  raw,
  selected,
  onSelect,
  zoom,
  onZoom,
  staticExploded = false,
}: {
  progress: MotionValue<number>;
  raw: MotionValue<number>;
  selected: Part;
  onSelect: (part: Part) => void;
  zoom: ZoomState;
  onZoom: (z: ZoomState) => void;
  staticExploded?: boolean;
}) {
  const [Mod, setMod] = useState<ComponentType<Laptop3DProps> | null>(null);
  useEffect(() => {
    let live = true;
    import("./laptop-3d")
      .then((m) => {
        if (live) setMod(() => m.default);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const poster = <StaticFrame selected={selected} onSelect={onSelect} />;
  if (!Mod)
    return (
      <>
        {poster}
        <ModelCredit />
      </>
    );
  return (
    <>
      <Mod
        progress={progress}
        raw={raw}
        selected={selected}
        onSelect={onSelect}
        zoom={zoom}
        onZoom={onZoom}
        fallback={poster}
        staticExploded={staticExploded}
      />
      <ModelCredit />
    </>
  );
}

/* CC BY 4.0 attribution for the 3D laptop models (Vinish.dev) — kept
   with the diagram it credits, directly beneath the frame. */
function ModelCredit() {
  return (
    <p className="mt-3 text-[13px] leading-5 text-muted">
      3D laptop models by vinish.dev, CC BY 4.0
    </p>
  );
}

function NoteAndNoJs() {
  return (
    <>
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
    </>
  );
}

type SectionProps = {
  selected: Part;
  onSelect: (part: Part) => void;
  zoom: ZoomState;
  onZoom: (z: ZoomState) => void;
};

/* Desktop (≥768px): heading + grid pin together for the scrub
   (the Phase 6 wipe pattern). The scrub runs over 2.5vh of scrolling
   and the wrapper is 0.3vh taller, so the fully-open stack holds,
   pinned, after progress reaches 1.0. */
function DesktopScrub({ selected, onSelect, zoom, onZoom }: SectionProps) {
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
      setWrapperHeight(sticky.offsetHeight + (SCRUB_VH + HOLD_VH) * vh);
      const top = documentTop(wrapper);
      applyRange(rangeRef, raw, top - 76, top + SCRUB_VH * vh - 76);
      wrapper.dataset.scrubStart = String(top - 76);
      wrapper.dataset.scrubEnd = String(top + SCRUB_VH * vh - 76);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sticky);
    window.addEventListener("resize", measure);
    /* The wrapper's documentTop shifts as images/fonts above the
       section finish loading (the mount-time measure raced them and
       came out 540px early on a cold load, so the wipe started
       before the frame had pinned). Re-measure whenever any
       resource loads — capture phase, since load does not bubble —
       and on window load, so the range is re-taken once the layout
       above is stable. Repeated measures are cheap: setWrapperHeight
       with the same value bails out and motion values do not notify
       on an unchanged value. */
    window.addEventListener("load", measure);
    document.addEventListener("load", measure, true);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      document.removeEventListener("load", measure, true);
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
              <Reveal>
                <DiagramFrame
                  progress={progress}
                  raw={raw}
                  selected={selected}
                  onSelect={onSelect}
                  zoom={zoom}
                  onZoom={onZoom}
                />
              </Reveal>
              <DetailPanel
                selected={selected}
                zoomed={zoom}
                onCloseZoom={() => onZoom(null)}
              />
            </div>
          </div>
        </div>
        <NoteAndNoJs />
      </div>
    </section>
  );
}

/* Mobile (<768px): heading scrolls in, then the frame alone pins
   (sticky, never a trap — the wipe pattern) for the scrub; the
   detail panel follows in normal flow below the wrapper. */
function MobileScrub({ selected, onSelect, zoom, onZoom }: SectionProps) {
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
        top + SCRUB_VH * vh - 76 - sticky.offsetHeight
      );
      wrapper.dataset.scrubStart = String(top - 76);
      wrapper.dataset.scrubEnd = String(
        top + SCRUB_VH * vh - 76 - sticky.offsetHeight
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sticky);
    window.addEventListener("resize", measure);
    /* Same re-measure-on-load as DesktopScrub: the wrapper's
       documentTop shifts as images above finish loading. */
    window.addEventListener("load", measure);
    document.addEventListener("load", measure, true);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      document.removeEventListener("load", measure, true);
    };
  }, [rangeRef, raw]);

  return (
    <section
      id="laptop-diagram"
      className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
    >
      <div className="mx-auto w-[min(100%-48px,1200px)] lg:w-[min(100%-240px,1200px)]">
        <DiagramHeading />
        <div
          ref={wrapperRef}
          className="relative"
          style={{ height: `${(SCRUB_VH + HOLD_VH) * 100}vh` }}
        >
          <div ref={stickyRef} className="sticky top-[76px]">
            <Reveal>
              <DiagramFrame
                progress={progress}
                raw={raw}
                selected={selected}
                onSelect={onSelect}
                zoom={zoom}
                onZoom={onZoom}
              />
            </Reveal>
          </div>
        </div>
        <div className="mt-6">
          <DetailPanel
            selected={selected}
            zoomed={zoom}
            onCloseZoom={() => onZoom(null)}
          />
        </div>
        <NoteAndNoJs />
      </div>
    </section>
  );
}

/* Static section — server HTML and no-JS: the fully exploded stack,
   all dots visible, no scrub, no zoom. */
function StaticSection({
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
          <div>
            <Reveal>
              <StaticFrame selected={selected} onSelect={onSelect} />
            </Reveal>
            <ModelCredit />
          </div>
          <DetailPanel
            selected={selected}
            zoomed={null}
            onCloseZoom={() => {}}
          />
        </div>
        <NoteAndNoJs />
      </div>
    </section>
  );
}

/* Reduced-motion section: the exploded 3D state, statically (no
   scrub). Clicking a part still selects it and zooms the camera —
   instantly, with no animation. */
function Static3DSection({ selected, onSelect, zoom, onZoom }: SectionProps) {
  const progress = useMotionValue(1);
  const raw = useMotionValue(0);
  return (
    <section
      id="laptop-diagram"
      className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
    >
      <div className="mx-auto w-[min(100%-48px,1200px)] lg:w-[min(100%-240px,1200px)]">
        <DiagramHeading />
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <Reveal>
            <DiagramFrame
              progress={progress}
              raw={raw}
              selected={selected}
              onSelect={onSelect}
              zoom={zoom}
              onZoom={onZoom}
              staticExploded
            />
          </Reveal>
          <DetailPanel
            selected={selected}
            zoomed={zoom}
            onCloseZoom={() => onZoom(null)}
          />
        </div>
        <NoteAndNoJs />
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

  /* Server HTML and no-JS render the static exploded stack; reduced
     motion renders the exploded 3D state statically; the scrub only
     mounts when JS is running and motion is allowed (the
     Before/After wipe pattern). */
  if (!mounted) {
    return <StaticSection selected={selected} onSelect={setSelected} />;
  }
  if (reduce) {
    return (
      <Static3DSection
        selected={selected}
        onSelect={setSelected}
        zoom={zoom}
        onZoom={setZoom}
      />
    );
  }
  const props: SectionProps = {
    selected,
    onSelect: setSelected,
    zoom,
    onZoom: setZoom,
  };
  if (isDesktop) return <DesktopScrub {...props} />;
  return <MobileScrub {...props} />;
}
