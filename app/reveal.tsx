"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* Scroll reveal: fades + rises once when the element enters the viewport.
   Falls back to visible immediately when IntersectionObserver is unavailable. */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLDivElement | HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = `reveal${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`;
  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;
  if (as === "li") {
    return (
      <li ref={ref as React.Ref<HTMLLIElement>} style={style} className={cls}>
        {children}
      </li>
    );
  }
  return (
    <div ref={ref as React.Ref<HTMLDivElement>} style={style} className={cls}>
      {children}
    </div>
  );
}
