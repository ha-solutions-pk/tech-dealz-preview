"use client";

import { ArrowIcon, AsteriskIcon } from "./design-icons";
import dynamic from "next/dynamic";
import { useMotionValue } from "motion/react";
const Laptop3D = dynamic(() => import("./laptop-3d"), {
  loading: () => <div className="laptop-canvas laptop-canvas--hero" />,
});

export default function Hero() {
  const progress = useMotionValue(0);
  return (
    <section id="home" className="hero-section">
      <div className="hero-topline shell enter d1">
        <span>
          <i className="status-dot" /> LAPTOP REPAIR & ACCESSORIES
        </span>
        <span>WAPDA TOWN, LAHORE</span>
      </div>
      <div className="hero-grid shell">
        <div className="hero-copy">
          <h1 className="enter d2">
            Your laptop.
            <br />A new lease
            <br />
            of <em>life.</em>
            <span className="hero-period">
              <AsteriskIcon />
            </span>
          </h1>
          <p className="enter d3">
            From the first diagnosis to the final screw.
            <br className="hidden sm:block" /> Laptop repairs, upgrades and
            everyday essentials.
            <br className="hidden sm:block" /> Right here in Wapda Town.
          </p>
          <div id="hero-ctas" className="hero-actions enter d4">
            <a href="https://wa.me/923324440702" className="primary-button">
              Let’s fix your laptop <ArrowIcon />
            </a>
            <a href="#laptop-diagram" className="hero-explore">
              Explore the inside <span>↓</span>
            </a>
          </div>
        </div>
        <div className="hero-product enter d3">
          <div className="hero-orbit" aria-hidden="true" />
          <span className="product-index">01 / REPAIR. REVIVE. RECONNECT.</span>
          <Laptop3D progress={progress} hero />
          <div className="product-note">
            <span className="status-dot" />
            <span>
              Small details.
              <br />
              <strong>Big difference.</strong>
            </span>
            <span className="product-cross">+</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom shell enter d5">
        <a
          href="https://www.mykarigar.pk/vendor/tech-dealz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="hero-stars">★★★★★</span>
          <strong>4.9</strong>
          <span>
            30 reviews on MyKarigar <ArrowIcon />
          </span>
        </a>
        <span>Free diagnosis. A clear next step.</span>
        <a href="#laptop-diagram" className="scroll-cue">
          SCROLL TO DISCOVER <span>↓</span>
        </a>
      </div>
    </section>
  );
}
