"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { type MotionValue } from "motion/react";
import { createLaptop } from "./laptop-model";
import { PARTS, type Part } from "./laptop-parts";

export type Laptop3DProps = {
  progress: MotionValue<number>;
  selected?: Part;
  onSelect?: (part: Part) => void;
  hero?: boolean;
  onUnavailable?: () => void;
};

export default function Laptop3D({
  progress,
  selected,
  onSelect,
  hero = false,
  onUnavailable,
}: Laptop3DProps) {
  const host = useRef<HTMLDivElement>(null);
  const dots = useRef(new Map<string, HTMLButtonElement>());
  const [status, setStatus] = useState("loading");
  // WebGL availability is an external capability established only after mounting.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      setStatus("fallback");
      onUnavailable?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(hero ? 8 : 8.5, hero ? 6 : 6.8, hero ? 12 : 13.5);
    camera.lookAt(0, hero ? 1 : 0.4, 0);
    scene.add(new THREE.HemisphereLight(0xc1e9ef, 0x152b31, 2));
    const key = new THREE.DirectionalLight(0xffffff, 4);
    key.position.set(-4, 7, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x5fffe2, 2);
    rim.position.set(3, 4, -4);
    scene.add(rim);
    const model = createLaptop();
    scene.add(model.root);
    let visible = false,
      disposed = false,
      frame = 0;
    const projected = new THREE.Vector3();
    function render() {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      const p = progress.get();
      model.pose(p, hero);
      model.root.updateMatrixWorld(true);
      renderer.render(scene, camera);
      el!.dataset.progress = p.toFixed(3);
      for (const [id, button] of dots.current) {
        model.anchors[id].getWorldPosition(projected);
        projected.project(camera);
        // Parts hidden inside the shell must not leave invisible focus targets.
        const show = p > 0.78 && projected.z < 1;
        button.hidden = !show;
        button.tabIndex = show ? 0 : -1;
        button.style.left = `${(projected.x * 0.5 + 0.5) * 100}%`;
        button.style.top = `${(-projected.y * 0.5 + 0.5) * 100}%`;
      }
    }
    function requestRender() {
      if (!frame && !disposed) frame = requestAnimationFrame(render);
    }
    const resize = new ResizeObserver(() => {
      const w = el.clientWidth,
        h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / Math.max(h, 1);
      // Portrait frames need extra distance to retain the entire 5-layer stack.
      camera.fov = camera.aspect < 0.85 ? 43 : 34;
      camera.updateProjectionMatrix();
      requestRender();
    });
    resize.observe(el);
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        requestRender();
      },
      { rootMargin: "100px" },
    );
    intersection.observe(el);
    const unsubscribe = progress.on("change", requestRender);
    const contextLost = (e: Event) => {
      e.preventDefault();
      visible = false;
      setStatus("fallback");
      onUnavailable?.();
    };
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    document.addEventListener("visibilitychange", requestRender);
    setStatus("ready");
    requestRender();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      unsubscribe();
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", requestRender);
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      model.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress, hero, onUnavailable]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Visible HTML poster on the server, during loading, or without WebGL.
  const hotspotIds = ["screen", "keyboard", "motherboard", "battery", "body"];
  return (
    <div
      ref={host}
      className={`laptop-canvas ${hero ? "laptop-canvas--hero" : ""}`}
      data-renderer={status}
    >
      {status !== "ready" && (
        <div
          className="laptop-poster"
          role="img"
          aria-label="Exploded laptop: display, keyboard, motherboard, battery and base"
        >
          <div className="poster-layer poster-screen" />
          <div className="poster-layer poster-keys" />
          <div className="poster-layer poster-board" />
          <div className="poster-layer poster-battery" />
          <div className="poster-layer poster-base" />
        </div>
      )}
      {!hero &&
        status === "ready" &&
        PARTS.filter((p) => hotspotIds.includes(p.id)).map((part) => (
          <button
            key={part.id}
            ref={(el) => {
              if (el) dots.current.set(part.id, el);
              else dots.current.delete(part.id);
            }}
            className="part-hotspot"
            hidden
            tabIndex={-1}
            aria-label={`Explore ${part.title}`}
            aria-pressed={selected?.id === part.id}
            onClick={() => onSelect?.(part)}
          >
            <span>{String(part.num).padStart(2, "0")}</span>
          </button>
        ))}
    </div>
  );
}
