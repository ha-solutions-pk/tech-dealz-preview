"use client";

import { useState } from "react";
import { REVIEW_CARDS, type ReviewCard } from "./reviews";

/* Reviews slider — Phase 8.
 *
 * Continuous auto-scrolling marquee (CSS animation, transform only —
 * the motion budget's allowed property). The card set is rendered
 * twice; the track translates -50% so the loop is seamless. The second
 * copy is aria-hidden: screen readers and the reduced-motion static
 * grid see each card once.
 *
 * Pauses on hover and on focus-within (CSS) and on touch (touchstart /
 * touchend toggle a class). Under prefers-reduced-motion the animation
 * is removed and the track becomes a static centred grid (globals.css).
 * With JS disabled the CSS animation still runs — it is pure CSS — and
 * the reduced-motion fallback still applies.
 *
 * Cards show only verified content (see reviews.ts): the aggregate
 * rating, four verbatim Google quotes read by the live-browser check,
 * MyKarigar's own published note, and a link card. No invented
 * quotes, names, or testimonials. */

function Stars({ label = "Rated 4.9 out of 5 stars" }: { label?: string }) {
  return (
    <div
      className="text-[22px] leading-none tracking-[3px] text-star"
      aria-label={label}
    >
      ★★★★★
    </div>
  );
}

function ReviewCardView({ card }: { card: ReviewCard }) {
  if (card.kind === "quote") {
    return (
      <article className="flex h-full flex-col border border-line bg-card p-6">
        <Stars label="Rated 5 out of 5 stars" />
        <blockquote className="mt-3 flex-1 text-base leading-[26px] text-text">
          &ldquo;{card.quote}&rdquo;
        </blockquote>
        <p className="mt-3 text-base font-medium leading-6 text-text">
          {card.name}
        </p>
        <p className="mt-1 text-sm leading-5 text-muted">
          {card.source} review
        </p>
      </article>
    );
  }
  if (card.kind === "aggregate") {
    return (
      <article className="flex h-full flex-col border border-line bg-card p-6">
        <Stars />
        <p className="mt-3 text-[32px] font-medium leading-[38px] text-text">
          {card.rating}
        </p>
        <p className="mt-1 flex-1 text-base leading-[26px] text-text">
          {card.count}
        </p>
        <p className="mt-3 text-sm leading-5 text-muted">
          Source: {card.source}
        </p>
      </article>
    );
  }
  if (card.kind === "note") {
    return (
      <article className="flex h-full flex-col border border-line bg-card p-6">
        <h3 className="text-[18px] font-medium leading-[26px] text-text">
          {card.heading}
        </h3>
        <p className="mt-2 flex-1 text-base leading-[26px] text-text">
          {card.text}
        </p>
        <p className="mt-3 text-sm leading-5 text-muted">{card.source}</p>
      </article>
    );
  }
  return (
    <article className="flex h-full flex-col border border-line bg-card p-6">
      <h3 className="text-[18px] font-medium leading-[26px] text-text">
        {card.heading}
      </h3>
      <p className="mb-4 mt-2 flex-1 text-base leading-[26px] text-text">
        {card.text}
      </p>
      <a
        href={card.href}
        target="_blank"
        rel="noopener noreferrer"
        className="link-draw inline-flex min-h-11 items-center self-start text-base font-medium text-accent-text"
      >
        Read the reviews on MyKarigar →
      </a>
    </article>
  );
}

export default function ReviewsSlider() {
  const [touchPaused, setTouchPaused] = useState(false);

  return (
    <div
      className="reviews-marquee overflow-hidden"
      onTouchStart={() => setTouchPaused(true)}
      onTouchEnd={() => setTouchPaused(false)}
      onTouchCancel={() => setTouchPaused(false)}
    >
      <div
        className={`reviews-track flex w-max gap-3 lg:gap-6${
          touchPaused ? " is-paused" : ""
        }`}
      >
        {[...REVIEW_CARDS, ...REVIEW_CARDS].map((card, i) => (
          <div
            key={`${card.kind}-${i}`}
            aria-hidden={i >= REVIEW_CARDS.length || undefined}
            className="w-[300px] shrink-0"
          >
            <ReviewCardView card={card} />
          </div>
        ))}
      </div>
    </div>
  );
}
