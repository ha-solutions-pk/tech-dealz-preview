"use client";

import { useEffect, useState } from "react";
import Reveal from "./reveal";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is diagnosis free?",
    a: "Yes. We check your laptop and tell you what is wrong, free of charge.",
  },
  {
    q: "How long does a repair take?",
    a: "It depends on the repair. Most repairs take same day to 3 days, excluding Sunday. Message us on WhatsApp with your problem and we will tell you how long yours will take.",
  },
  {
    q: "Is there a warranty on repairs?",
    a: "Warranty depends on the repaired thing. Ask us on WhatsApp before the repair and we will tell you what is covered for yours.",
  },
  {
    q: "What accessories do you have in the shop?",
    a: "Handsfree, cables, adapters, buds, AirPods, keyboards, mice, and other laptop and mobile accessories. Stock changes, so ask on WhatsApp to confirm before you come.",
  },
  {
    q: "Do you sell laptops?",
    a: "Yes, we do sell laptops — but that is not our main work, and we don't list fixed models. Message us on WhatsApp to ask what is available.",
  },
  {
    q: "Where is the shop, and when are you open?",
    a: "Shop No. 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore. Open Monday to Sunday, 1 PM to 11 PM. Call or WhatsApp 0332 4440702.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  // Spec §4.11: first item open by default on desktop, all closed on mobile.
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setOpen(0);
    }
  }, []);

  return (
    <div>
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        /* Motion spec §5.9: one-shot reveal per item, stagger 60ms
           (50ms on mobile). Accordion open/close behaviour untouched. */
        return (
          <Reveal
            key={item.q}
            delay={i * 60}
            mobileDelay={i * 50}
            className="mb-3"
          >
            <div className="rounded-xl border border-line bg-paper">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 text-left text-base font-bold text-text"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-xl leading-none text-accent transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ⌄
                </span>
              </button>
              <div className="faq-answer" data-open={isOpen}>
                <div>
                  <p className="px-5 pb-[18px] text-[15px] leading-[26px] text-muted">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
