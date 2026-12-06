import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** One purpose-built, generic laptop. All layers share the same footprint.
 * Dimensions are illustrative; this is not a service manual for a specific model. */
export function createLaptop() {
  const root = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({
    color: "#a6b4bc",
    metalness: 0.82,
    roughness: 0.28,
  });
  const edge = new THREE.MeshStandardMaterial({
    color: "#65737c",
    metalness: 0.8,
    roughness: 0.32,
  });
  const black = new THREE.MeshStandardMaterial({
    color: "#131b21",
    roughness: 0.48,
    metalness: 0.15,
  });
  const green = new THREE.MeshStandardMaterial({
    color: "#16443c",
    roughness: 0.5,
    metalness: 0.28,
  });
  const copper = new THREE.MeshStandardMaterial({
    color: "#b98855",
    metalness: 0.8,
    roughness: 0.26,
  });
  const gold = new THREE.MeshStandardMaterial({
    color: "#c9b679",
    metalness: 0.7,
    roughness: 0.35,
  });
  function box(
    parent: THREE.Object3D,
    size: [number, number, number],
    pos: [number, number, number],
    mat = metal,
    radius = 0.03,
  ) {
    const mesh = new THREE.Mesh(
      new RoundedBoxGeometry(
        ...size,
        2,
        Math.min(radius, Math.min(...size) / 2),
      ),
      mat,
    );
    mesh.position.set(...pos);
    parent.add(mesh);
    return mesh;
  }
  const base = new THREE.Group(),
    battery = new THREE.Group(),
    board = new THREE.Group(),
    deck = new THREE.Group(),
    display = new THREE.Group();
  root.add(base, battery, board, deck, display);
  box(base, [5.8, 0.18, 3.7], [0, 0, 0], metal, 0.08);
  // Machined shell rim, recessed interior, rubber feet and screws.
  box(base, [5.52, 0.025, 3.42], [0, 0.1, 0], black);
  for (const x of [-2.8, 2.8])
    box(base, [0.14, 0.46, 3.5], [x, 0.235, 0], metal);
  for (const z of [-1.76, 1.76])
    box(base, [5.5, 0.46, 0.14], [0, 0.235, z], metal);
  for (const x of [-2.55, 2.55])
    for (const z of [-1.5, 1.5]) {
      box(base, [0.5, 0.05, 0.14], [x, -0.11, z], black);
      const screw = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.02, 12),
        edge,
      );
      screw.position.set(x, 0.105, z);
      base.add(screw);
    }
  // Battery tray: three separate pouch cells, tabs and controller strip.
  box(battery, [5.25, 0.08, 2.5], [0, 0, 0.35], edge);
  for (let i = 0; i < 3; i++) {
    box(battery, [1.62, 0.15, 2.2], [-1.7 + i * 1.7, 0.1, 0.42], black, 0.05);
    box(battery, [0.23, 0.025, 0.17], [-1.7 + i * 1.7, 0.18, -0.75], copper);
    for (let j = 0; j < 3; j++)
      box(
        battery,
        [0.7 - j * 0.13, 0.006, 0.018],
        [-1.7 + i * 1.7, 0.18, 0.3 + j * 0.1],
        edge,
      );
  }
  box(battery, [4.7, 0.05, 0.24], [0, 0.09, -1], green);
  // Laptop motherboard, not a desktop board squeezed into a shell.
  box(board, [5.35, 0.07, 3.12], [0, 0, 0], green, 0.06);
  box(board, [0.85, 0.11, 0.85], [-0.2, 0.09, -0.25], black);
  box(board, [0.56, 0.02, 0.56], [-0.2, 0.16, -0.25], metal);
  // Etched traces, capacitors and connectors.
  for (let i = 0; i < 16; i++) {
    const x = -2.35 + i * 0.31;
    box(
      board,
      [0.012, 0.008, 0.6 + (i % 3) * 0.2],
      [x, 0.04, 0.8],
      gold,
      0.003,
    );
    box(board, [0.12, 0.1, 0.2], [x, 0.08, -1.27], black, 0.006);
  }
  const ram = new THREE.Group();
  board.add(ram);
  ram.position.set(1.35, 0.1, 0.55);
  box(ram, [1.55, 0.045, 0.48], [0, 0, 0], green);
  for (let i = 0; i < 4; i++)
    box(ram, [0.27, 0.06, 0.29], [-0.53 + i * 0.35, 0.05, 0], black);
  for (let i = 0; i < 18; i++)
    box(ram, [0.035, 0.008, 0.08], [-0.7 + i * 0.08, 0.025, 0.23], gold, 0.003);
  const ssd = new THREE.Group();
  board.add(ssd);
  ssd.position.set(0.5, 0.09, 1.12);
  box(ssd, [1.65, 0.05, 0.32], [0, 0, 0], black);
  box(ssd, [0.6, 0.015, 0.24], [0.1, 0.04, 0], metal);
  const hdd = box(board, [1.35, 0.14, 0.78], [-1.65, 0.12, 0.9], edge);
  box(board, [0.95, 0.012, 0.48], [-1.65, 0.2, 0.9], metal);
  // Twin cooling fans with individually modelled blades and copper heat pipes.
  for (const x of [-1.8, 1.8]) {
    const fan = new THREE.Group();
    fan.position.set(x, 0.1, -0.6);
    board.add(fan);
    const housing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.57, 0.57, 0.12, 48),
      black,
    );
    fan.add(housing);
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const blade = box(
        fan,
        [0.22, 0.025, 0.055],
        [Math.cos(a) * 0.34, 0.075, Math.sin(a) * 0.34],
        edge,
        0.01,
      );
      blade.rotation.y = -a + 0.5;
    }
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.03, 24),
      metal,
    );
    hub.position.y = 0.085;
    fan.add(hub);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0.17, -0.35),
      new THREE.Vector3(x * 0.5, 0.22, -0.65),
      new THREE.Vector3(-0.2, 0.22, -0.25),
    ]);
    board.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.055, 8, false),
        copper,
      ),
    );
  }
  const port = box(board, [0.18, 0.18, 0.34], [2.68, 0.07, -0.35], metal);
  for (const z of [-0.35, 0.25, 0.85])
    box(base, [0.015, 0.11, 0.28], [2.877, 0.12, z], black, 0.015);
  // Separate palmrest/keyboard deck. No duplicate baked-in keyboard underneath.
  box(deck, [5.8, 0.14, 3.7], [0, 0, 0], metal, 0.07);
  box(deck, [4.85, 0.015, 1.92], [0, 0.08, -0.52], black, 0.08);
  const keyGeometry = new RoundedBoxGeometry(0.3, 0.045, 0.28, 2, 0.02);
  const keys = new THREE.InstancedMesh(keyGeometry, black, 70);
  const matrix = new THREE.Matrix4();
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 14; col++) {
      matrix.makeTranslation(-2.21 + col * 0.34, 0.11, -1.25 + row * 0.34);
      keys.setMatrixAt(row * 14 + col, matrix);
    }
  deck.add(keys);
  box(deck, [2, 0.04, 0.24], [0, 0.11, 0.48], black);
  box(deck, [1.95, 0.012, 0.79], [0, 0.08, 1.13], edge, 0.06);
  box(deck, [1.91, 0.012, 0.75], [0, 0.089, 1.13], metal, 0.05);
  for (const x of [-2.62, 2.62])
    for (let i = 0; i < 23; i++)
      box(
        deck,
        [0.12, 0.007, 0.016],
        [x, 0.075, -1.25 + i * 0.07],
        black,
        0.003,
      );
  // Display: screen is on the underside when the lid is shut.
  box(display, [5.8, 0.15, 3.7], [0, 0, 0], edge, 0.08);
  box(display, [5.63, 0.017, 3.53], [0, -0.081, 0], black, 0.06);
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#091b20";
  ctx.fillRect(0, 0, 1024, 640);
  const glow = ctx.createRadialGradient(680, 200, 5, 550, 300, 700);
  glow.addColorStop(0, "#50dcc0");
  glow.addColorStop(0.36, "#167b75");
  glow.addColorStop(1, "#07171c");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 640);
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.ellipse(
      540 + i * 12,
      330 + i * 15,
      400 - i * 30,
      200 - i * 19,
      -0.45,
      0,
      Math.PI * 2,
    );
    ctx.strokeStyle = `rgba(174,255,229,${0.28 - i * 0.025})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.fillStyle = "#e4fff7";
  ctx.font = "500 27px sans-serif";
  ctx.fillText("tech dealz", 48, 565);
  ctx.fillStyle = "#a2dfd1";
  ctx.font = "15px monospace";
  ctx.fillText("A NEW LEASE OF LIFE.", 49, 596);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(5.31, 3.2),
    new THREE.MeshBasicMaterial({ map: texture }),
  );
  screen.rotation.x = Math.PI / 2;
  screen.position.set(0, -0.093, 0);
  display.add(screen);
  const cameraDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.026, 12, 8),
    black,
  );
  cameraDot.position.set(0, -0.1, -1.68);
  display.add(cameraDot);
  box(display, [0.48, 0.012, 0.048], [0, 0.08, 0], metal);
  const anchors: Record<string, THREE.Object3D> = {
    screen: display,
    panel: display,
    keyboard: deck,
    motherboard: board,
    ram,
    ssd,
    battery,
    "charging-port": port,
    hdd,
    body: base,
  };
  function pose(progress: number, hero = false) {
    const smooth = (t: number) => {
      const v = THREE.MathUtils.clamp(t, 0, 1);
      return v * v * (3 - 2 * v);
    };
    const open = hero ? 1 : smooth(progress / 0.24);
    const spread = hero ? 0 : smooth((progress - 0.22) / 0.64);
    base.position.y = -0.08 - spread * 2.05;
    battery.scale.y = 0.75;
    battery.position.y = 0.04 - spread * 1.1;
    board.scale.y = 0.75;
    board.position.y = 0.2 + spread * 0.09;
    deck.position.y = 0.46 + spread * 1.13;
    // Rotate about the rear hinge while opening, then lift into the aligned stack.
    const angle = -1.86 * open;
    display.rotation.x = THREE.MathUtils.lerp(angle, -Math.PI + 0.08, spread);
    display.position.set(
      0,
      THREE.MathUtils.lerp(0.65 - Math.sin(angle) * 1.85, 3.02, spread),
      THREE.MathUtils.lerp(-1.85 + Math.cos(angle) * 1.85, 0, spread),
    );
    root.rotation.y = hero ? -0.12 : THREE.MathUtils.lerp(-0.16, 0.08, spread);
  }
  function dispose() {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    root.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        geometries.add(o.geometry);
        for (const m of Array.isArray(o.material) ? o.material : [o.material])
          materials.add(m);
      }
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    texture.dispose();
  }
  pose(0);
  return { root, anchors, pose, dispose };
}
