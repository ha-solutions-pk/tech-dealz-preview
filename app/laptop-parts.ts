/* The 10 physical repairs on the laptop diagram (Phase 9).
   Symptom + fix text is verbatim from the copy file
   (content/sitemap-and-copy.md §5). The `layer` / `x` / `y` fields
   position the part's dot on the strip-based static exploded stack
   (the no-JS / poster fallback); the 3D scene anchors the dots from
   the real model positions instead. Shared by laptop-diagram.tsx
   (section scaffolding, detail panel, static stack) and
   laptop-3d.tsx (the Three.js scene) so there is one source of truth.
   Software / Windows install, data recovery and diagnostics are not
   parts on the diagram — they are named in the line under it. */

export const WA = "https://wa.me/923324440702";

export type Part = {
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

export const PARTS: Part[] = [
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

/* Click-to-zoom state: the part the camera is zoomed on, or null for
   the full exploded view. The zoom is camera-based in the 3D scene
   (no pixel translate), so there is no tx/ty. */
export type ZoomState = { part: Part } | null;
