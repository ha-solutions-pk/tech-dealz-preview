"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import {
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { PARTS, type Part, type ZoomState } from "./laptop-parts";

/* Phase 10 — REAL 3D laptop diagram (Three.js).
   Replaces the Phase 9/9.2 strip-based diagram. The laptop is a real
   3D model (thin-laptop.glb, CC BY 4.0 vinish.dev — generic slim
   silver laptop, NOT a Mac) combined with separate hardware models
   from the same source (pc-parts-set.glb, hard-disk-drive.glb,
   motherboard.glb). All models live in public/models/ as GLB.
   The user rejected the 9.1 scroll version (4 Dec 2026 13:02 PKT):
   the assembled first view did not look like a packed complete
   laptop, scrolling made the layers look like images stretching far
   away, and the page scrolled past before the laptop was fully open.
   This scene answers each complaint in 3D:
   1. COMPLETE LAPTOP FIRST. The scene opens on the real closed
      laptop (lid shut, rotation.x = LID_CLOSED). Nothing is visible
      except the closed laptop.
   2. BOUNDED SPACING. Scroll opens the lid on its hinge first, then
      the parts lift out of the base with capped heights — the fully
      exploded stack fits the frame with margins at 390px and 1440px,
      constant scale, no part flying far away or leaving the frame.
      The parts start inside the closed base (hidden by the deck) and
      fade in as they emerge, so nothing clips through the keyboard.
   3. PIN UNTIL FULLY OPEN. The scrub (owned by the parent, same
      2.5vh + 0.3vh hold as Phase 9.2) completes the explode at
      progress 0.85 and holds fully open before the page moves on.
   REVISION (4 Dec 2026 14:33 PKT, user: "The keyboard should be
   like separate and the motherboard should be separate" + "The
   pieces should lift up towards upside like this", pointing at the
   Phase 9 vertical stack): the keyboard is now its own code-built
   lift-out layer (the baked keyboard is part of the Base mesh, so a
   silver deck plate covers it), the motherboard is its own layer
   with a clear gap from the keyboard, and EVERY part lifts STRAIGHT
   UP along world Y — no horizontal drift — forming a vertical stack
   above the base like the Phase 9 image. The lid still opens on its
   hinge first; only the parts' lift direction is vertical.
   Clicking a part zooms the CAMERA toward it and tilts the part
   toward the viewer; other parts dim; the detail panel (parent)
   updates with the verbatim copy. Hotspots are HTML buttons
   projected from the 3D part positions every frame, so they stay
   tappable and accessible (44px, aria-pressed, focus ring).
   Parts are desktop-sized in the source files — they are scaled to
   laptop size in the scene. Nothing here is engineering-exact; the
   shapes are generic and read correctly visually. The screen
   wallpaper in the source model is a macOS-style dock, so the screen
   material is replaced with a neutral gradient texture (no OS UI).
   Safety: reduced motion shows the exploded 3D state statically
   (no scrub, zoom is instant, no auto-rotate). No-JS renders the
   strip-based static stack (parent). If WebGL is unavailable, or a
   model fails to load, the same static stack is shown instead. */
const LID_CLOSED = 1.571; // 90° — verified: lid lies flat on the deck.
   // 95° sinks the lid INTO the base (deck/touchpad show through it).
const LID_OPEN = 0; // authored open angle (~100° from closed)
const LID_PHASE_END = 0.25; // scroll opens the lid first
const EXPLODE_END = 0.85; // explode completes, then hold
const FRAME_BG = 0x09131e; // the render's own background (matches strips)

/* Per-part explode: lift in metres STRAIGHT UP along world Y above
   the assembled position. No horizontal drift (dx/dz) — every part
   rises directly above its home position, forming a vertical stack
   above the base like the Phase 9 image. The lid alone keeps its
   hinge lean + dz (it opens on the hinge, it is not a lift-out
   layer). Layer order bottom→top mirrors Phase 9: base, small
   parts, motherboard, RAM, keyboard. The keyboard (0.36) and the
   motherboard (0.19) are distinct layers with empty space between
   them — keyboard bottom 0.366 vs motherboard top ~0.226. */
type ExplodeSpec = {
  lift: number;
  dx?: number;
  dz?: number;
};

const EXPLODE: Record<string, ExplodeSpec> = {
  lid: { lift: 0.1, dz: -0.02 },
  motherboard: { lift: 0.19 },
  ram: { lift: 0.27 },
  ram2: { lift: 0.29 },
  ssd: { lift: 0.12 },
  sata: { lift: 0.1 },
  hdd: { lift: 0.08 },
  battery: { lift: 0.05 },
  port: { lift: 0.04 },
  keyboard: { lift: 0.36 },
};

/* Assembled placement inside the base (metres, laptop space:
   X = width, Z = depth, front = +Z, Y = up). Base interior is
   x ±0.145, z ±0.10, deck top y ≈ 0.0135. Parts sit inside the
   closed base (hidden by the deck) and emerge as they lift. Tall
   parts are squashed in Y so they fit inside the shell. */
type Placement = {
  pos: [number, number, number];
  scale: number | [number, number, number];
};

const PLACE: Record<string, Placement> = {
  motherboard: { pos: [-0.06, 0.005, -0.005], scale: [0.58, 0.58 * 0.45, 0.58] },
  ram1: { pos: [0.085, 0.008, -0.005], scale: 0.6 },
  ram2: { pos: [0.085, 0.008, 0.025], scale: 0.6 },
  nvme: { pos: [0.085, 0.008, 0.06], scale: 1 },
  sata: { pos: [-0.095, 0.008, 0.072], scale: 0.6 },
  hdd: { pos: [-0.09, 0.007, 0.06], scale: [0.45, 0.45 * 0.6, 0.45] },
  battery: { pos: [0, 0.0075, 0.072], scale: 1 },
  port: { pos: [0.152, 0.008, -0.04], scale: 1 },
  /* Keyboard: assembled hidden inside the base (its key tops sit
     below the deck plate, so the closed laptop and the just-opened
     deck show no keyboard at all); it fades in as it rises. The
     footprint matches the baked keyboard exactly (Keys_Black bbox
     x ±0.1388, z −0.0786…0.0219). */
  keyboard: { pos: [0, 0.006, -0.0285], scale: 1 },
};

/* Dots fade in as their part becomes visible: the screen dot sits
   on the closed lid from the start; the panel/body dots appear as
   the lid opens; the keyboard and the internal parts appear as they
   lift out of the base. */
function revealForPart(id: string, lidT: number, exT: number): number {
  if (id === "screen") return 1;
  if (id === "panel" || id === "body") return lidT;
  return smoothstep(exT / 0.3);
}

function smoothstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

/* Neutral screen: the source model's wallpaper is a macOS-style
   dock, so the screen gets a plain dark gradient instead — no OS UI. */
function makeScreenTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 160;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, "#0e2a33");
  grad.addColorStop(0.55, "#0b1220");
  grad.addColorStop(1, "#0a2e28");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 160);
  const glow = g.createRadialGradient(128, 70, 10, 128, 70, 120);
  glow.addColorStop(0, "rgba(0,179,154,0.35)");
  glow.addColorStop(1, "rgba(0,179,154,0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, 256, 160);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

type PartGroup = {
  tilt: THREE.Group; // zoom tilt lives here
  wrap: THREE.Group; // explode position/scale lives here
  anchor: THREE.Object3D; // hotspot projection point
  mats: THREE.Material[]; // cloned materials, for dimming
  basePos: THREE.Vector3;
  spec: ExplodeSpec;
};

type SceneApi = {
  zoomToPart: (partId: string) => void;
  clearZoom: () => void;
};

export type Laptop3DProps = {
  progress: MotionValue<number>;
  raw: MotionValue<number>;
  selected: Part;
  onSelect: (part: Part) => void;
  zoom: ZoomState;
  onZoom: (z: ZoomState) => void;
  fallback: ReactNode;
  staticExploded?: boolean;
};

const DOT_IDS = PARTS.map((p) => p.id);

export default function Laptop3D({
  progress,
  raw,
  selected,
  onSelect,
  zoom,
  onZoom,
  fallback,
  staticExploded = false,
}: Laptop3DProps) {
  const reduce = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const progressRef = useRef(0);
  const zoomRef = useRef<ZoomState>(null);
  zoomRef.current = zoom;
  const zoomPRef = useRef(0);
  const reduceRef = useRef(reduce);
  reduceRef.current = reduce;
  const staticRef = useRef(staticExploded);
  staticRef.current = staticExploded;
  const apiRef = useRef<SceneApi | null>(null);
  const dotRefs = useRef(new Map<string, HTMLButtonElement>());

  /* The zoom state lives in the parent — the back button, the scroll
     clear and a resize all set it to null without touching the scene.
     Mirror it: whenever it becomes null, clear the camera zoom goal
     too, or the camera stays zoomed after the panel has closed. */
  useEffect(() => {
    if (!zoom) apiRef.current?.clearZoom();
  }, [zoom]);

  useMotionValueEvent(progress, "change", (v) => {
    progressRef.current = v;
  });

  /* Scrolling while zoomed moves the parts under the zoom — clear it
     once progress has moved on from where it was set. */
  useMotionValueEvent(raw, "change", (v) => {
    if (zoomRef.current && Math.abs(v - zoomPRef.current) > 0.03) {
      onZoom(null);
      apiRef.current?.clearZoom();
    }
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const init = async (): Promise<(() => void) | undefined> => {
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        if (!disposed) setFailed(true);
        return undefined;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(FRAME_BG, 1);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.appendChild(renderer.domElement);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(FRAME_BG);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.1));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(0.4, 0.8, 0.5);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xffffff, 0.7);
      fill.position.set(-0.5, 0.3, -0.4);
      scene.add(fill);

      const camera = new THREE.PerspectiveCamera(38, 3 / 2, 0.01, 20);

      const loader = new GLTFLoader();
      let laptop: THREE.Group;
      let parts: THREE.Group;
      let board: THREE.Group;
      let hddScene: THREE.Group;
      try {
        const [l, p, b, h] = await Promise.all([
          loader.loadAsync("/models/thin-laptop.glb"),
          loader.loadAsync("/models/pc-parts-set.glb"),
          loader.loadAsync("/models/motherboard.glb"),
          loader.loadAsync("/models/hard-disk-drive.glb"),
        ]);
        laptop = l.scene;
        parts = p.scene;
        board = b.scene;
        hddScene = h.scene;
      } catch {
        if (!disposed) setFailed(true);
        return undefined;
      }
      if (disposed) {
        renderer.dispose();
        if (renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
        return undefined;
      }

      /* The screen wallpaper is a macOS-style dock — replace it
         with a neutral gradient (no OS UI). Also capture the base's
         own Alu_Silver material for the deck plate below, so the
         plate's silver matches the base exactly. */
      const screenTex = makeScreenTexture();
      /* Holder object (not a plain let): TS does not track narrowing
         through closure assignments, so a let assigned only inside
         traverse would read as `null` at the use site below. */
      const aluHolder: { mat: THREE.Material | null } = { mat: null };
      laptop.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => {
            if (m.name === "Alu_Silver" && !aluHolder.mat) aluHolder.mat = m;
            if (m.name === "Screen_Dunes") {
              o.material = new THREE.MeshBasicMaterial({
                map: screenTex,
                toneMapped: false,
              });
            }
          });
        }
      });

      const assembly = new THREE.Group();
      scene.add(assembly);

      /* Pull the named nodes out of their source scenes and reparent
         them into per-part wrappers. Node positions are zeroed (they
         were places on the parts mat); node rotations are kept (they
         lay the flat parts flat). */
      const take = (root: THREE.Group, name: string): THREE.Object3D | null => {
        const o = root.getObjectByName(name);
        if (!o) return null;
        o.position.set(0, 0, 0);
        return o;
      };

      /* Clone materials per part so dimming one part never affects
         another that shares the source material. Baseline is fully
         opaque: the source GLBs carry no wrongly-transparent
         material (motherboard/battery/HDD are all OPAQUE; only the
         Labels/Perf MASK cutouts and the fan's glow ring use alpha,
         both intentional), so any transparency at runtime comes only
         from the fade/dim logic below, never from the source. */
      const cloneMats = (wrap: THREE.Group): THREE.Material[] => {
        const mats: THREE.Material[] = [];
        wrap.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            const ms = Array.isArray(o.material) ? o.material : [o.material];
            const clones = ms.map((m) => {
              const c = m.clone();
              c.transparent = false;
              c.opacity = 1;
              c.depthWrite = true;
              mats.push(c);
              return c;
            });
            o.material = Array.isArray(o.material) ? clones : clones[0];
          }
        });
        return mats;
      };

      const groups = new Map<string, PartGroup>();
      const register = (
        id: string,
        node: THREE.Object3D | null,
        place: Placement,
        spec: ExplodeSpec,
        extra?: (wrap: THREE.Group) => void
      ) => {
        const tilt = new THREE.Group();
        const wrap = new THREE.Group();
        tilt.add(wrap);
        assembly.add(tilt);
        if (node) wrap.add(node);
        if (extra) extra(wrap);
        const s = place.scale;
        if (typeof s === "number") wrap.scale.setScalar(s);
        else wrap.scale.set(s[0], s[1], s[2]);
        wrap.position.set(place.pos[0], place.pos[1], place.pos[2]);
        const anchor = new THREE.Object3D();
        wrap.add(anchor);
        groups.set(id, {
          tilt,
          wrap,
          anchor,
          mats: cloneMats(wrap),
          basePos: wrap.position.clone(),
          spec,
        });
      };

      /* --- Laptop shell --- */
      const lidNode = take(laptop, "Lid");
      /* Lid: its own group pivoted on the hinge (0, 0.016, -0.101).
         The node rotation opens/closes it; the group carries the
         explode lift + lean. */
      const lidGroup = new THREE.Group();
      lidGroup.position.set(0, 0.016, -0.101);
      if (lidNode) lidGroup.add(lidNode);
      const lidTilt = new THREE.Group();
      lidTilt.add(lidGroup);
      assembly.add(lidTilt);
      const lidAnchor = new THREE.Object3D();
      lidGroup.add(lidAnchor);
      /* Screen dot: its own anchor on the lid node, near the top of
         the screen — high enough that it never crowds the keyboard
         dot below it (the keyboard layer sits directly above the
         lid's middle at full explode). The panel dot uses the lid
         centre, so the two never stack on one spot. */
      const screenAnchor = new THREE.Object3D();
      screenAnchor.position.set(0, 0.19, 0);
      if (lidNode) lidNode.add(screenAnchor);
      groups.set("lid", {
        tilt: lidTilt,
        wrap: lidGroup,
        anchor: lidAnchor,
        mats: cloneMats(lidGroup),
        basePos: lidGroup.position.clone(),
        spec: EXPLODE.lid,
      });

      const baseWrap = new THREE.Group();
      const baseNode = take(laptop, "Base");
      const padNode = take(laptop, "Touchpad");
      if (baseNode) baseWrap.add(baseNode);
      if (padNode) baseWrap.add(padNode);
      /* Deck plate: covers the baked-in keyboard (Key_Well +
         Keys_Black are part of the Base mesh) with a flat silver
         plate flush with the deck, so that once the code-built
         keyboard lifts away the base shows a plain deck — never two
         keyboards. Footprint x ±0.142, z −0.082…0.025 covers the key
         well (x ±0.1408, z −0.080…0.0233) with a small margin; top
         at y 0.0138 sits just above the key tops (0.0132) and just
         below the closed lid's underside (~0.0142), so it never
         clips the lid and never z-fights the keys. */
      const deckPlate = new THREE.Mesh(
        new THREE.BoxGeometry(0.284, 0.0025, 0.107),
        aluHolder.mat
          ? aluHolder.mat.clone()
          : new THREE.MeshStandardMaterial({
              color: 0xb9bdc2,
              metalness: 0.85,
              roughness: 0.36,
            })
      );
      deckPlate.position.set(0, 0.01255, -0.0285);
      baseWrap.add(deckPlate);
      const baseTilt = new THREE.Group();
      baseTilt.add(baseWrap);
      assembly.add(baseTilt);
      const baseAnchor = new THREE.Object3D();
      baseWrap.add(baseAnchor);
      groups.set("base", {
        tilt: baseTilt,
        wrap: baseWrap,
        anchor: baseAnchor,
        mats: cloneMats(baseWrap),
        basePos: baseWrap.position.clone(),
        spec: { lift: 0 },
      });

      /* --- Motherboard + its riders (CPU, fan) --- */
      register(
        "motherboard",
        take(board, "Motherboard"),
        PLACE.motherboard,
        EXPLODE.motherboard,
        (wrap) => {
          const cpu = take(parts, "Processor");
          if (cpu) {
            const g = new THREE.Group();
            g.add(cpu);
            g.position.set(-0.02, 0.028, -0.02);
            g.scale.setScalar(0.7);
            wrap.add(g);
          }
          const fan = take(parts, "Case_Fan");
          if (fan) {
            const g = new THREE.Group();
            g.add(fan);
            g.position.set(0.085, 0.012, -0.055);
            g.scale.setScalar(0.55);
            wrap.add(g);
          }
        }
      );

      /* --- Separate parts --- */
      register("ram", take(parts, "Ram_Stick_1"), PLACE.ram1, EXPLODE.ram);
      register("ram2", take(parts, "Ram_Stick_2"), PLACE.ram2, EXPLODE.ram2);
      register("ssd", take(parts, "Nvme_Ssd"), PLACE.nvme, EXPLODE.ssd);
      register("sata", take(parts, "Sata_Ssd"), PLACE.sata, EXPLODE.sata);
      register("hdd", take(hddScene, "Hard_Disk"), PLACE.hdd, EXPLODE.hdd);

      /* --- Code-built keyboard: its own lift-out layer --- */
      const buildKeyboard = (): THREE.Group => {
        const g = new THREE.Group();
        const plate = new THREE.Mesh(
          new THREE.BoxGeometry(0.278, 0.0015, 0.101),
          new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.7 })
        );
        plate.position.y = 0.00075;
        g.add(plate);
        /* Key caps: 5 rows, generic layout, no letters, no brand.
           One InstancedMesh (unit box, per-instance scale) so the
           whole keyboard is a single draw call. Slot pitch 0.278/14
           wide, 0.101/5 deep; caps are 83% of their slot. */
        const KEY_H = 0.0035;
        const KEY_D = 0.015;
        const UNIT = 0.278 / 14;
        const ROW_PITCH = 0.101 / 5;
        const rows: number[][] = [
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
          [1, 1, 1, 5, 1, 1, 1, 1, 1, 1],
        ];
        const keyGeo = new THREE.BoxGeometry(1, 1, 1);
        const keyMat = new THREE.MeshStandardMaterial({
          color: 0x17181b,
          roughness: 0.55,
          metalness: 0.1,
        });
        const count = rows.reduce((n, r) => n + r.length, 0);
        const keys = new THREE.InstancedMesh(keyGeo, keyMat, count);
        const m4 = new THREE.Matrix4();
        const q = new THREE.Quaternion();
        const pos = new THREE.Vector3();
        const scl = new THREE.Vector3();
        let i = 0;
        rows.forEach((row, ri) => {
          const z = -0.0404 + ri * ROW_PITCH;
          let x = -0.139 + UNIT / 2;
          row.forEach((w) => {
            const cx = x + ((w - 1) * UNIT) / 2;
            m4.compose(
              pos.set(cx, 0.0015 + KEY_H / 2, z),
              q,
              scl.set(w * UNIT * 0.83, KEY_H, KEY_D)
            );
            keys.setMatrixAt(i++, m4);
            x += w * UNIT;
          });
        });
        keys.instanceMatrix.needsUpdate = true;
        g.add(keys);
        return g;
      };
      register("keyboard", buildKeyboard(), PLACE.keyboard, EXPLODE.keyboard);

      /* --- Code-built parts (no model in the set) --- */
      const batteryWrap = new THREE.Group();
      batteryWrap.add(
        new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.01, 0.035),
          new THREE.MeshStandardMaterial({ color: 0x232528 })
        )
      );
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.002, 0.007),
        new THREE.MeshStandardMaterial({ color: 0x3a3d42 })
      );
      stripe.position.set(0, 0.006, -0.013);
      batteryWrap.add(stripe);
      register("battery", batteryWrap, PLACE.battery, EXPLODE.battery);

      const portWrap = new THREE.Group();
      const port = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.006, 0.02, 16),
        new THREE.MeshStandardMaterial({
          color: 0xb3b7ba,
          metalness: 0.7,
          roughness: 0.35,
        })
      );
      port.rotation.z = Math.PI / 2;
      portWrap.add(port);
      register("port", portWrap, PLACE.port, EXPLODE.port);

      /* Anchors from world bounding boxes at the exploded state:
         the lid anchor sits on the screen, the rest at their part
         centres. */
      const explodeAll = () => {
        groups.forEach((g) => {
          g.wrap.position.set(
            g.basePos.x + (g.spec.dx ?? 0),
            g.basePos.y + g.spec.lift,
            g.basePos.z + (g.spec.dz ?? 0)
          );
        });
        if (lidNode) lidNode.rotation.x = LID_OPEN;
        lidGroup.rotation.x = -0.4;
        assembly.updateMatrixWorld(true);
      };
      explodeAll();
      const setAnchor = (id: string, p: THREE.Vector3) => {
        const g = groups.get(id);
        if (!g) return;
        g.wrap.worldToLocal(p);
        g.anchor.position.copy(p);
      };
      const boxOf = (g: PartGroup) => new THREE.Box3().setFromObject(g.wrap);
      setAnchor("lid", boxOf(groups.get("lid")!).getCenter(new THREE.Vector3()));
      setAnchor("motherboard", boxOf(groups.get("motherboard")!).getCenter(new THREE.Vector3()));
      setAnchor("ram", boxOf(groups.get("ram")!).getCenter(new THREE.Vector3()));
      setAnchor("ram2", boxOf(groups.get("ram2")!).getCenter(new THREE.Vector3()));
      setAnchor("ssd", boxOf(groups.get("ssd")!).getCenter(new THREE.Vector3()));
      setAnchor("sata", boxOf(groups.get("sata")!).getCenter(new THREE.Vector3()));
      setAnchor("hdd", boxOf(groups.get("hdd")!).getCenter(new THREE.Vector3()));
      setAnchor("battery", boxOf(groups.get("battery")!).getCenter(new THREE.Vector3()));
      setAnchor("port", boxOf(groups.get("port")!).getCenter(new THREE.Vector3()));
      setAnchor("keyboard", boxOf(groups.get("keyboard")!).getCenter(new THREE.Vector3()));
      /* Keyboard dot: nudged to the front-left of the key field so
         it never crowds the screen dot above it — at 390px the two
         nearly coincided and the screen dot became un-tappable at
         its centre. The anchor stays on the keyboard (spacebar
         row, left of centre); the zoom aim moves with it. */
      const kbAnchorObj = groups.get("keyboard")!.anchor;
      kbAnchorObj.position.x -= 0.06;
      kbAnchorObj.position.z += 0.03;
      const baseBox = boxOf(groups.get("base")!);
      setAnchor("base", new THREE.Vector3(0, baseBox.max.y, baseBox.max.z - 0.05));
      /* Body anchor: front-left corner of the palm rest — far
         enough from the HDD dot (left side, back) that the two never
         crowd each other at 390px, where the whole base is small. */
      const bodyAnchor = new THREE.Object3D();
      bodyAnchor.position.set(-0.145, baseBox.max.y + 0.002, 0.1);
      baseWrap.add(bodyAnchor);

      /* Part → group + anchor lookup for the 10 hotspots. Screen and
         panel both live on the lid; body on the base; keyboard on its
         own group; the RAM hotspot covers both sticks (dot on the
         first stick, zoom target between them). */
      const partTarget = (id: string): { g: PartGroup; anchor: THREE.Object3D } | null => {
        switch (id) {
          case "screen":
            return { g: groups.get("lid")!, anchor: screenAnchor };
          case "panel":
            return { g: groups.get("lid")!, anchor: groups.get("lid")!.anchor };
          case "keyboard":
            return { g: groups.get("keyboard")!, anchor: groups.get("keyboard")!.anchor };
          case "motherboard":
            return { g: groups.get("motherboard")!, anchor: groups.get("motherboard")!.anchor };
          case "ram":
            return { g: groups.get("ram")!, anchor: groups.get("ram")!.anchor };
          case "ssd":
            return { g: groups.get("ssd")!, anchor: groups.get("ssd")!.anchor };
          case "battery":
            return { g: groups.get("battery")!, anchor: groups.get("battery")!.anchor };
          case "charging-port":
            return { g: groups.get("port")!, anchor: groups.get("port")!.anchor };
          case "hdd":
            return { g: groups.get("hdd")!, anchor: groups.get("hdd")!.anchor };
          case "body":
            return { g: groups.get("base")!, anchor: bodyAnchor };
          default:
            return null;
        }
      };
      const isZoomedPart = (groupId: string, zoomedId: string | null): boolean => {
        if (!zoomedId) return false;
        if (zoomedId === "screen" || zoomedId === "panel") return groupId === "lid";
        if (zoomedId === "keyboard") return groupId === "keyboard";
        if (zoomedId === "body") return groupId === "base";
        if (zoomedId === "ram") return groupId === "ram" || groupId === "ram2";
        return groupId === zoomedId;
      };

      const applyPose = (p: number): { lidT: number; exT: number } => {
        const lidT = smoothstep(p / LID_PHASE_END);
        const exT = smoothstep((p - LID_PHASE_END) / (EXPLODE_END - LID_PHASE_END));
        if (lidNode) lidNode.rotation.x = LID_CLOSED * (1 - lidT);
        lidGroup.rotation.x = -0.4 * exT;
        lidGroup.position.y = 0.016 + EXPLODE.lid.lift * exT;
        lidGroup.position.z = -0.101 + (EXPLODE.lid.dz ?? 0) * exT;
        groups.forEach((g, id) => {
          if (id === "lid" || id === "base") return;
          g.wrap.position.set(
            g.basePos.x + (g.spec.dx ?? 0) * exT,
            g.basePos.y + g.spec.lift * exT,
            g.basePos.z + (g.spec.dz ?? 0) * exT
          );
          /* Fade in as the part emerges above the deck (y ≈ 0.014):
             nothing clips through the keyboard. Depth write is
             restored here every frame so a part that was dimmed
             (depth write off, below) writes depth again the moment
             the zoom clears. */
          const fade = smoothstep(exT / 0.3);
          g.mats.forEach((m) => {
            m.transparent = fade < 1;
            m.opacity = fade;
            m.depthWrite = true;
          });
        });
        /* The lid and base never fade. */
        groups.get("lid")!.mats.forEach((m) => {
          m.transparent = false;
          m.opacity = 1;
          m.depthWrite = true;
        });
        groups.get("base")!.mats.forEach((m) => {
          m.transparent = false;
          m.opacity = 1;
          m.depthWrite = true;
        });
        return { lidT, exT };
      };

      /* Camera framing state, lerped every frame toward its goals.
         Default framing is a function of the explode amount: the
         camera pulls back slightly and the target rises as the stack
         grows, so the whole exploded laptop stays in frame.
         CAM_DIR is nearly front-on (azimuth ~24°, elevation ~47°):
         the laptop's width axis reads almost horizontal on screen
         and the vertical stack reads as a column — the old
         (0.45, 0.95, 0.62) sat 36° off the front axis, which made
         the base plane's diagonal dominate and the whole stack read
         as leaning diagonally instead of rising straight up. A fully
         front-on camera (12°) was tried and rejected: the standing
         lid overlapped the keyboard layer and dots 1 and 3 nearly
         coincided. 24° keeps the lid and the keyboard apart. */
      const CAM_DIR = new THREE.Vector3(0.32, 0.85, 0.72).normalize();
      const defaultFraming = (exT: number) => {
        /* The camera dollies out as the stack grows: close on the
           packed laptop (it fills the frame), far on the exploded
           stack (the tall vertical stack needs the room — its top is
           ~0.38m up, so the dolly and the target both rise further
           than the old 0.25/0.11). */
        const target = new THREE.Vector3(0, 0.02 + 0.16 * exT, 0);
        const dist = 0.58 + 0.38 * exT;
        const pos = target.clone().addScaledVector(CAM_DIR, dist);
        return { pos, target };
      };
      const camPos = new THREE.Vector3();
      const camTarget = new THREE.Vector3();
      const framing0 = defaultFraming(0);
      camPos.copy(framing0.pos);
      camTarget.copy(framing0.target);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
      const camPosGoal = new THREE.Vector3();
      const camTargetGoal = new THREE.Vector3();

      /* Zoom targets, set on click; the loop lerps the camera. */
      let zoomGoal: { pos: THREE.Vector3; target: THREE.Vector3 } | null = null;
      let tiltGoal = new Map<string, { x: number; y: number }>();
      const tmpV = new THREE.Vector3();
      const tmpV2 = new THREE.Vector3();
      apiRef.current = {
        zoomToPart(partId: string) {
          const t = partTarget(partId);
          if (!t) return;
          const wp = new THREE.Vector3();
          if (partId === "ram") {
            /* Aim between the two RAM sticks. */
            const a = new THREE.Vector3();
            const b = new THREE.Vector3();
            t.anchor.getWorldPosition(a);
            groups.get("ram2")!.anchor.getWorldPosition(b);
            wp.addVectors(a, b).multiplyScalar(0.5);
          } else {
            t.anchor.getWorldPosition(wp);
          }
          const viewDir = tmpV.copy(camera.position).sub(camTarget).normalize();
          /* Frame the part with margins: bigger parts get a farther
             camera, so the motherboard is not cut off at the edges. */
          const size = new THREE.Box3().setFromObject(t.g.wrap).getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z);
          const dist = THREE.MathUtils.clamp(0.28 + maxDim * 0.8, 0.3, 0.45);
          const pos = wp.clone().addScaledVector(viewDir, dist);
          pos.y += 0.02;
          zoomGoal = { pos, target: wp };
          const tilt =
            partId === "screen" || partId === "panel"
              ? { x: -0.2, y: 0 }
              : { x: 0.1, y: -0.35 };
          tiltGoal = new Map([[partId, tilt]]);
        },
        clearZoom() {
          zoomGoal = null;
          tiltGoal = new Map();
        },
      };

      /* Sizing. */
      const resize = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(container);

      /* Pause when off-screen or the tab is hidden (mobile battery). */
      let visible = true;
      const clock = new THREE.Clock();
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) clock.getDelta();
        },
        { rootMargin: "200px" }
      );
      io.observe(container);
      const onVis = () => {
        if (!document.hidden) clock.getDelta();
      };
      document.addEventListener("visibilitychange", onVis);
      const onCtxLost = (e: Event) => {
        e.preventDefault();
        if (!disposed) setFailed(true);
      };
      renderer.domElement.addEventListener("webglcontextlost", onCtxLost);

      /* Pointer orbit (desktop fine-pointer only, never while
         zoomed, never under reduced motion): a small azimuth /
         polar offset on the camera position. */
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      const orbit = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointerMove = (e: PointerEvent) => {
        if (!finePointer || reduceRef.current) return;
        const r = container.getBoundingClientRect();
        orbit.tx = (e.clientX - r.left) / r.width - 0.5;
        orbit.ty = (e.clientY - r.top) / r.height - 0.5;
      };
      const onPointerLeave = () => {
        orbit.tx = 0;
        orbit.ty = 0;
      };
      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);

      let raf = 0;
      let firstFrame = true;
      const loop = () => {
        if (disposed) return;
        raf = requestAnimationFrame(loop);
        if (!visible || document.hidden) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const instant = staticRef.current || reduceRef.current;
        const p = staticRef.current ? 1 : progressRef.current;
        const { lidT, exT } = applyPose(p);

        /* Orbit targets ease toward the pointer. */
        orbit.x += (orbit.tx - orbit.x) * 0.15;
        orbit.y += (orbit.ty - orbit.y) * 0.15;

        /* Camera: default framing from the explode amount; zoom
           overrides it. Damped lerp — smooth, never a jump (instant
           under reduced motion / static mode). */
        const framing = defaultFraming(exT);
        if (zoomGoal) {
          camTargetGoal.copy(zoomGoal.target);
          camPosGoal.copy(zoomGoal.pos);
        } else {
          camTargetGoal.copy(framing.target);
          camPosGoal.copy(framing.pos);
          if (finePointer && !reduceRef.current) {
            const a = orbit.x * 0.1;
            const e = orbit.y * 0.06;
            tmpV2.copy(camPosGoal).sub(camTargetGoal);
            const r = tmpV2.length();
            const theta = Math.atan2(tmpV2.x, tmpV2.z) + a;
            const phi = Math.acos(THREE.MathUtils.clamp(tmpV2.y / r, -1, 1)) + e;
            const rr = Math.sin(phi) * r;
            camPosGoal.set(
              camTargetGoal.x + rr * Math.sin(theta),
              camTargetGoal.y + r * Math.cos(phi),
              camTargetGoal.z + rr * Math.cos(theta)
            );
          }
        }
        const k = instant ? 1 : 1 - Math.exp(-4 * dt);
        camPos.lerp(camPosGoal, k);
        camTarget.lerp(camTargetGoal, k);
        camera.position.copy(camPos);
        camera.lookAt(camTarget);

        /* Zoom tilt + dimming. */
        const zoomedId = zoomRef.current?.part.id ?? null;
        groups.forEach((g, id) => {
          const isPart = isZoomedPart(id, zoomedId);
          const tilt = isPart && zoomedId ? tiltGoal.get(zoomedId) ?? { x: 0, y: 0 } : { x: 0, y: 0 };
          g.tilt.rotation.x += (tilt.x - g.tilt.rotation.x) * k;
          g.tilt.rotation.y += (tilt.y - g.tilt.rotation.y) * k;
          if (zoomedId && !isPart) {
            g.mats.forEach((m) => {
              m.transparent = true;
              m.opacity = Math.min(m.opacity, 0.35);
              /* A translucent part that still writes depth punches a
                 hole in the zoomed part behind it — do not write
                 depth while dimmed. applyPose restores it above. */
              m.depthWrite = false;
            });
          }
        });

        renderer.render(scene, camera);
        if (firstFrame) {
          firstFrame = false;
          if (!disposed) setReady(true);
        }

        /* Project the anchors onto the hotspot buttons. */
        const w = container.clientWidth;
        const h = container.clientHeight;
        for (const id of DOT_IDS) {
          const el = dotRefs.current.get(id);
          if (!el) continue;
          const t = partTarget(id);
          if (!t) continue;
          tmpV.setFromMatrixPosition(t.anchor.matrixWorld);
          tmpV.project(camera);
          const behind = tmpV.z > 1;
          const reveal = revealForPart(id, lidT, exT);
          const x = (tmpV.x * 0.5 + 0.5) * w;
          const y = (-tmpV.y * 0.5 + 0.5) * h;
          el.style.transform = `translate(${x - 22}px, ${y - 22}px)`;
          el.style.opacity = behind ? "0" : String(reveal);
          el.style.pointerEvents = !behind && reveal > 0.5 ? "auto" : "none";
          el.tabIndex = !behind && reveal > 0.5 ? 0 : -1;
          el.setAttribute("aria-hidden", !behind && reveal > 0.5 ? "false" : "true");
        }
      };
      raf = requestAnimationFrame(loop);

      return () => {
        disposed = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
        renderer.domElement.removeEventListener("webglcontextlost", onCtxLost);
        apiRef.current = null;
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            o.geometry.dispose();
            const ms = Array.isArray(o.material) ? o.material : [o.material];
            ms.forEach((m) => {
              const mat = m as THREE.MeshStandardMaterial & { map?: THREE.Texture | null };
              if (mat.map) mat.map.dispose();
              m.dispose();
            });
          }
        });
        renderer.dispose();
        if (renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    init().then((c) => {
      cleanup = c;
      if (disposed) cleanup?.();
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Click a hotspot: select the part, then zoom the camera to it
     (or back out if it is already zoomed). Under reduced motion the
     zoom is instant (the loop lerps with factor 1). Selecting works
     even before the scene is ready. */
  const onDotClick = (part: Part) => {
    onSelect(part);
    if (zoom && zoom.part.id === part.id) {
      onZoom(null);
      apiRef.current?.clearZoom();
      return;
    }
    zoomPRef.current = progressRef.current;
    onZoom({ part });
    apiRef.current?.zoomToPart(part.id);
  };

  if (failed) return <>{fallback}</>;

  return (
    <div
      ref={containerRef}
      className="laptop-diagram-tilt relative aspect-[3/2] overflow-hidden border border-line-dark bg-[#09131E]"
    >
      {/* Poster until the 3D scene has rendered its first frame. */}
      {!ready && <div className="absolute inset-0">{fallback}</div>}
      {/* Hotspot buttons, positioned every frame by the render loop. */}
      {PARTS.map((part) => (
        <button
          key={part.id}
          ref={(el) => {
            if (el) dotRefs.current.set(part.id, el);
            else dotRefs.current.delete(part.id);
          }}
          type="button"
          onClick={() => onDotClick(part)}
          aria-pressed={selected.id === part.id}
          aria-label={`${part.title} — part ${part.num} of 10`}
          className="dot-in absolute left-0 top-0 flex h-11 w-11 items-center justify-center"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full text-[15px] font-medium shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition-colors ${
              selected.id === part.id
                ? "bg-white text-ink ring-2 ring-accent"
                : zoom
                  ? "bg-accent text-ink"
                  : "bg-accent text-ink hover:bg-white"
            }`}
          >
            {part.num}
          </span>
        </button>
      ))}
    </div>
  );
}
