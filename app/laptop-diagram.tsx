"use client";

import { ArrowIcon } from "./design-icons";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useMounted, useMediaQuery } from "./motion-helpers";
import { PARTS, WA } from "./laptop-parts";

const Laptop3D = dynamic(() => import("./laptop-3d"), {
  loading: () => (
    <div className="laptop-canvas scene-loading">Preparing your close-up…</div>
  ),
});
const stages = [
  "The complete laptop",
  "Opening it up",
  "Separating the layers",
  "Every layer, revealed",
];

export default function LaptopDiagram() {
  const section = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(PARTS[0]);
  const [stage, setStage] = useState(0);
  const [manual, setManual] = useState(false);
  const [fallback, setFallback] = useState(false);
  const onUnavailable = useCallback(() => setFallback(true), []);
  const mounted = useMounted();
  const shortScreen = useMediaQuery(
    "(max-height: 650px), (max-width: 767px) and (max-height: 760px)",
  );
  const reduce = useReducedMotion();
  const enabled = mounted && !reduce && !shortScreen && !fallback;
  const raw = useMotionValue(0);
  const smooth = useSpring(raw, {
    stiffness: 85,
    damping: 28,
    restDelta: 0.001,
  });
  const progress = reduce || shortScreen || fallback || manual ? raw : smooth;

  useEffect(() => {
    if (reduce || shortScreen || fallback) {
      raw.set(1);
      return;
    }
    if (manual) return;
    const el = section.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const range = el.offsetHeight - window.innerHeight;
      // Finish at 85% of the sticky journey, leaving time to inspect the stack.
      const p = Math.max(0, Math.min(1, -rect.top / Math.max(1, range * 0.85)));
      raw.set(p);
      setStage(p < 0.12 ? 0 : p < 0.4 ? 1 : p < 0.86 ? 2 : 3);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    ro.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reduce, shortScreen, fallback, manual, raw, enabled]);

  const showLayers = () => {
    setManual(true);
    raw.set(1);
    setStage(3);
  };
  const resume = () => setManual(false);

  return (
    <section
      ref={section}
      id="laptop-diagram"
      className={`anatomy ${enabled ? "anatomy--scroll" : ""}`}
      aria-labelledby="anatomy-title"
    >
      <div className="anatomy-sticky">
        <div className="anatomy-top shell">
          <p className="eyebrow">
            <span className="status-dot" /> THE ANATOMY OF A REPAIR
          </p>
          <a href="#repairs" className="quiet-link">
            Skip to all repairs <ArrowIcon />
          </a>
        </div>
        <div className="anatomy-layout shell">
          <div className="anatomy-copy">
            <h2 id="anatomy-title">
              Good repair.
              <br /> Right down to
              <br /> <em>every layer.</em>
            </h2>
            <p className="anatomy-intro">
              A familiar laptop. A closer look. Scroll to separate its parts and
              discover what we can put right.
            </p>
            <div className="part-detail" aria-live="polite" aria-atomic="true">
              <span className="part-number">
                {String(selected.num).padStart(2, "0")} / 10
              </span>
              <h3>{selected.title}</h3>
              <p>{selected.symptom}</p>
              <p className="part-fix">{selected.fix}</p>
              <a
                href={`${WA}?text=${encodeURIComponent(`Hi Tech Dealz, I would like to ask about ${selected.title.toLowerCase()} for my laptop.`)}`}
                className="quiet-link"
              >
                Let’s talk about your repair <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="anatomy-visual">
            <div className="scene-caption">
              <span>TD—01 / EXPLORER</span>
              <span>ILLUSTRATIVE MODEL</span>
            </div>
            <Laptop3D
              progress={progress}
              selected={selected}
              onSelect={setSelected}
              onUnavailable={onUnavailable}
            />
            <div className="scene-footer">
              <span>{enabled ? stages[stage] : "Every layer, revealed"}</span>
              {enabled && (
                <button type="button" onClick={manual ? resume : showLayers}>
                  {manual ? (
                    "Resume scroll ↕"
                  ) : (
                    <>
                      Show all layers <ArrowIcon />
                    </>
                  )}
                </button>
              )}
            </div>
            <div className="scene-progress" aria-hidden="true">
              <motion.div style={{ scaleX: progress }} />
            </div>
          </div>
        </div>
        <div className="part-picker shell" aria-label="Laptop repair parts">
          {PARTS.map((part) => (
            <button
              key={part.id}
              type="button"
              aria-pressed={selected.id === part.id}
              onClick={() => {
                setSelected(part);
                showLayers();
              }}
            >
              <span>{String(part.num).padStart(2, "0")}</span>
              {part.title.replace(" replacement", "").replace(" repair", "")}
            </button>
          ))}
        </div>
        <noscript>
          <p className="shell">
            Explore screen, keyboard, motherboard, battery and body repairs in
            the complete repair list below.
          </p>
        </noscript>
      </div>
    </section>
  );
}
