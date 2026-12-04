/* Reviews slider data — Phase 8.
 *
 * SOURCE CHECK (binding): the aggregate (4.9 stars, 30 reviews) comes
 * from the MyKarigar listing ("30 reviews on Google. Detailed reviews
 * coming soon.") and Daraz shows star-only ratings. On 4 Dec 2026 a
 * live-browser check read FOUR verbatim 5-star Google reviews for the
 * shop; those four quotes below are reproduced EXACTLY as written,
 * with the reviewer names as shown on Google, source "Google".
 *
 * NEVER invent review quotes, reviewer names, or testimonials in this
 * file. Every card below is either the verified aggregate, MyKarigar's
 * own published note (attributed to MyKarigar, not to a customer), a
 * verbatim Google quote read by the live-browser check, or a link card
 * to the real listing. No card reads as an individual customer's words
 * except the four verbatim Google quotes, and no quotation marks wrap
 * invented text. */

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
  | { kind: "quote"; quote: string; name: string; source: string }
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
    kind: "quote",
    quote:
      "Really great service! He is a genuinely good and honest person, and he always has a solution for every problem. He explains everything clearly and does his work with care. Highly recommended for anyone looking for honest and quality laptop service.",
    name: "Hanzla Ahmad",
    source: "Google",
  },
  {
    kind: "quote",
    quote:
      "Everytime, they make me happy of their kind services. And also i bought laptops many times and other things from there. I will always recommend this shop for any kind of gadgets.",
    name: "Bilawal Hussain",
    source: "Google",
  },
  {
    kind: "quote",
    quote:
      "Excellent experience! He is a very good, honest, and trustworthy person. He knows his work really well and can find a solution to almost any laptop problem. The service is quick, the work is reliable, and the rates are very reasonable. Overall, a great person and an excellent laptop repair service. Highly recommended!",
    name: "HA Community",
    source: "Google",
  },
  {
    kind: "quote",
    quote:
      "Excellent Service with the most reasonable pricing and professional customer dealing by Arsal Baig",
    name: "Ahmed Imam Asim",
    source: "Google",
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
