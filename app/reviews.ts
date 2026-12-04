/* Reviews slider data — Phase 8.
 *
 * SOURCE CHECK (binding): no real individual 5-star review texts with
 * reviewer names exist in any publicly readable source. MyKarigar shows
 * only the aggregate (4.9 stars, 30 reviews — "30 reviews on Google.
 * Detailed reviews coming soon.") and Daraz shows star-only ratings.
 *
 * NEVER invent review quotes, reviewer names, or testimonials in this
 * file. Every card below is either the verified aggregate, MyKarigar's
 * own published note (attributed to MyKarigar, not to a customer), or a
 * link card to the real listing. No card reads as an individual
 * customer's words, and no quotation marks wrap invented text.
 *
 * When the shop owner supplies real quotes, add them here as
 *   { kind: "quote", quote: "...", name: "...", source: "..." }
 * entries and the slider renders them — no component rebuild needed. */

export const MYKARIGAR_REVIEWS =
  "https://www.mykarigar.pk/vendor/tech-dealz";

export type ReviewCard =
  | {
      kind: "aggregate";
      rating: string;
      count: string;
      source: string;
      sourceUrl: string;
    }
  | { kind: "note"; heading: string; text: string; source: string }
  | { kind: "cta"; heading: string; text: string; href: string };

export const REVIEW_CARDS: ReviewCard[] = [
  {
    kind: "aggregate",
    rating: "4.9",
    count: "30 reviews on Google",
    source: "MyKarigar listing for Tech Dealz",
    sourceUrl: MYKARIGAR_REVIEWS,
  },
  {
    kind: "note",
    heading: "Detailed reviews coming soon",
    text: "“30 reviews on Google. Detailed reviews coming soon.”",
    source: "MyKarigar's note on the Tech Dealz listing",
  },
  {
    kind: "cta",
    heading: "Read the reviews on MyKarigar",
    text: "See the shop's rating on the MyKarigar listing.",
    href: MYKARIGAR_REVIEWS,
  },
];
