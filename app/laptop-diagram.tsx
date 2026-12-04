"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Reveal from "./reveal";
import { useMounted } from "./motion-helpers";

const WA = "https://wa.me/923324440702";

/* Phase 9 — interactive laptop diagram.
   Parts are the 10 physical repairs from the copy file
   (content/sitemap-and-copy.md §5); symptom + fix text is verbatim.
   Positions are % of the exploded render (public/images/
   laptop-exploded.png, 1920×1280), checked against the rendered image:
   the dots sit on their part and stay ≥44px apart at 390px.
   Software / Windows install, data recovery and diagnostics are not
   parts on the diagram — they are named in the line under it. */

type Part = {
  id: string;
  num: number;
  title: string;
  symptom: string;
  fix: string;
  icon: string;
  x: number;
  y: number;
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
    x: 33,
    y: 61,
  },
  {
    id: "ssd",
    num: 6,
    title: "SSD",
    symptom: "Slow to start, or the drive has failed.",
    fix: "We fit a new SSD for faster start-up and more storage — message us on WhatsApp to ask what fits your laptop.",
    icon: "/icons/repair-ssd.svg",
    x: 71,
    y: 59,
  },
  {
    id: "battery",
    num: 7,
    title: "Battery replacement",
    symptom:
      "Dies quickly, only works while plugged in, or the battery is swollen.",
    fix: "We fit a new battery and check charging and backup before handing it back.",
    icon: "/icons/repair-battery.svg",
    x: 50,
    y: 70,
  },
  {
    id: "charging-port",
    num: 8,
    title: "Charging port repair",
    symptom:
      "Loose charger, only charges at an angle, or not charging at all.",
    fix: "We repair or replace the charging port and check it holds the charger firmly.",
    icon: "/icons/repair-charging-port.svg",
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
    x: 58,
    y: 90,
  },
];

export default function LaptopDiagram() {
  const [selected, setSelected] = useState<Part>(PARTS[0]);
  const reduce = useReducedMotion();
  const mounted = useMounted();
  const frameRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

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

  return (
    <section
      id="laptop-diagram"
      className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
    >
      <div className="mx-auto w-[min(100%-48px,1200px)] lg:w-[min(100%-240px,1200px)]">
        <Reveal>
          <h2 className="mb-3 text-[24px] font-normal leading-[30px] tracking-[-0.025em] lg:text-[32px] lg:leading-[40px]">
            See what&rsquo;s inside your laptop.
          </h2>
          <p className="mb-8 max-w-[640px] text-base leading-[26px] text-text lg:mb-12">
            Tap a part to see the problem it causes and how we fix it.
          </p>
        </Reveal>

        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          {/* Diagram — dark frame so the render's own dark ground blends in.
              No caption under the image (theme-spec §12). */}
          <Reveal>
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
              className="laptop-diagram-tilt relative border border-line-dark bg-ink-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/laptop-exploded.png"
                alt="Exploded view of a laptop with its screen, display panel, keyboard, motherboard, RAM, SSD, battery and body separated into layers"
                width={1920}
                height={1280}
                loading="lazy"
                className="block h-auto w-full"
              />
              {PARTS.map((p) => {
                const active = selected.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(p)}
                    aria-pressed={active}
                    aria-label={`${p.title} — part ${p.num} of 10`}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[15px] font-medium shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition-colors ${
                        active
                          ? "bg-white text-ink ring-2 ring-accent"
                          : "bg-accent text-ink hover:bg-white"
                      }`}
                    >
                      {p.num}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </Reveal>

          {/* Detail panel — one part at a time, Screen by default. */}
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
            </div>
          </Reveal>
        </div>

        <p className="mt-5 text-sm leading-5 text-muted">
          Software, data recovery and diagnostics don&rsquo;t sit on the
          diagram — they&rsquo;re in the repair list above.
        </p>

        {/* No-JS fallback: the server HTML already shows the image and
            the Screen panel; this list makes every part reachable
            without JavaScript (hotspot buttons do nothing with JS off). */}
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
