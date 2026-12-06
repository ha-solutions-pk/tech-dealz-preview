import Faq from "./faq";
import Reveal from "./reveal";
import BeforeAfter from "./before-after";
import CountUp from "./count-up";
import ReviewsSlider from "./reviews-slider";
import LaptopDiagram from "./laptop-diagram";
import Hero from "./hero";
import HowLine from "./how-line";
import ParallaxFigure from "./parallax-figure";
import WhyWords from "./why-words";
import { PhoneActionBar, ScrollProgress, SiteHeader } from "./chrome";

const WA = "https://wa.me/923324440702";
const TEL = "tel:+923324440702";
const PHONE = "0332 4440702";
const MAP = "https://www.google.com/maps/search/?api=1&query=C797%2BJX+Lahore";
/* Phase 8 — Google Maps embed, plus code C797+JX Lahore, no API key.
   The shop has NO Google Maps listing of its own — this embed shows
   the plus-code location, not a claimed listing. */
const MAP_EMBED = "https://www.google.com/maps?q=C797%2BJX+Lahore&output=embed";
const MYKARIGAR = "https://www.mykarigar.pk/vendor/tech-dealz";
const IG_MAIN = "https://www.instagram.com/techdealz24k/";
const IG_SECOND = "https://www.instagram.com/techdealzpk/";

/* ---------- icons: standalone SVG files in public/icons/ ----------
   Theme-spec §7: no tinted tile — the 20px SVG sits directly on the
   card, stroke ink (#131A26) in the file itself. */
function ImgTile({ src, alt }: { src: string; alt: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={alt}
      width={20}
      height={20}
      loading="lazy"
      className="mb-3 h-5 w-5"
    />
  );
}

/* ---------- data (copy file only) ---------- */
const PILLARS = [
  {
    icon: "/icons/pillar-diagnosis.svg",
    title: "Free diagnosis",
    text: "Know the problem before you decide on a repair.",
  },
  {
    icon: "/icons/pillar-repairs.svg",
    title: "Every type of repair",
    text: "Screen to motherboard, RAM to data recovery. All in one shop.",
  },
  {
    icon: "/icons/pillar-warranty.svg",
    title: "Warranty depends on the repair",
    text: "Ask us before we start, and we will tell you what is covered.",
  },
  {
    icon: "/icons/pillar-location.svg",
    title: "In Rehmat Market",
    text: "One shop, easy to find. Open 1–11 PM, every day.",
  },
];

const REPAIRS: { icon: string; title: string; symptom: string; fix: string }[] =
  [
    {
      icon: "/icons/repair-screen.svg",
      title: "Screen repair",
      symptom:
        "Cracked, flickering, or black screen — or lines across the display.",
      fix: "We fit a replacement screen and check the display, hinges, and camera before handing it back.",
    },
    {
      icon: "/icons/repair-panel.svg",
      title: "Panel change",
      symptom: "The display is damaged and needs a new panel.",
      fix: "We replace the full display panel and test brightness and colours before handing it back.",
    },
    {
      icon: "/icons/repair-battery.svg",
      title: "Battery replacement",
      symptom:
        "Dies quickly, only works while plugged in, or the battery is swollen.",
      fix: "We fit a new battery and check charging and backup before handing it back.",
    },
    {
      icon: "/icons/repair-keyboard.svg",
      title: "Keyboard replacement",
      symptom: "Keys missing, stuck, or typing the wrong letters.",
      fix: "We replace the keyboard and test every key before handing it back.",
    },
    {
      icon: "/icons/repair-charging-port.svg",
      title: "Charging port repair",
      symptom:
        "Loose charger, only charges at an angle, or not charging at all.",
      fix: "We repair or replace the charging port and check it holds the charger firmly.",
    },
    {
      icon: "/icons/repair-motherboard.svg",
      title: "Motherboard repair",
      symptom: "Won't turn on, no power, or shuts down for no reason.",
      fix: "We diagnose the board, repair or replace the faulty part, and test power-on before handing it back.",
    },
    {
      icon: "/icons/repair-body.svg",
      title: "Body change",
      symptom: "Cracked, bent, or broken laptop body.",
      fix: "We replace the damaged body parts and refit the screen, keyboard, and ports.",
    },
    {
      icon: "/icons/repair-ram.svg",
      title: "RAM",
      symptom: "Slow, freezing, or can't keep up with your work.",
      fix: "We fit more RAM to speed the laptop up — message us on WhatsApp to ask what fits your laptop.",
    },
    {
      icon: "/icons/repair-ssd.svg",
      title: "SSD",
      symptom: "Slow to start, or the drive has failed.",
      fix: "We fit a new SSD for faster start-up and more storage — message us on WhatsApp to ask what fits your laptop.",
    },
    {
      icon: "/icons/repair-hdd.svg",
      title: "HDD",
      symptom: "Old hard drive failing, noisy, or full.",
      fix: "We replace the failing hard drive with a new one.",
    },
    {
      icon: "/icons/repair-software.svg",
      title: "Software / Windows install",
      symptom: "Windows won't start, full of errors, or needs a fresh install.",
      fix: "We install Windows and set the laptop up ready to use.",
    },
    {
      icon: "/icons/repair-data-recovery.svg",
      title: "Data recovery",
      symptom:
        "Files lost, drive not opening, or a dead laptop with your work inside.",
      fix: "We recover your files where possible and hand them back to you — message us on WhatsApp first.",
    },
    {
      icon: "/icons/repair-diagnostics.svg",
      title: "Diagnostics",
      symptom: "Not sure what is wrong with your laptop?",
      fix: "We check the laptop, find the fault, and tell you what it needs. Diagnosis is free.",
    },
  ];

const STEPS = [
  {
    title: "WhatsApp or walk in",
    text: "Tell us what is wrong with your laptop.",
  },
  {
    title: "Free diagnosis",
    text: "We find the fault. Diagnosis costs nothing.",
  },
  {
    title: "We fix it",
    text: "How long it takes depends on the repair: same day to 3 days, excluding Sunday.",
  },
  {
    title: "Pick it up from the shop",
    text: "Collect your laptop from Shop 24k, Usmania Tower, Rehmat Market.",
  },
];

const ACCESSORIES: { icon: string; name: string; line: string }[] = [
  {
    icon: "/icons/acc-handsfree.svg",
    name: "Handsfree",
    line: "Wired handsfree for calls and music.",
  },
  {
    icon: "/icons/acc-cable.svg",
    name: "Cable",
    line: "Charging and data cables.",
  },
  {
    icon: "/icons/acc-adapter.svg",
    name: "Adapter",
    line: "Chargers and power adapters.",
  },
  { icon: "/icons/acc-buds.svg", name: "Buds", line: "Wireless earbuds." },
  {
    icon: "/icons/acc-airpods.svg",
    name: "AirPods",
    line: "AirPods and wireless audio.",
  },
  {
    icon: "/icons/acc-keyboard.svg",
    name: "Keyboard",
    line: "Keyboards for laptop and desktop use.",
  },
  {
    icon: "/icons/acc-mouse.svg",
    name: "Mouse",
    line: "Wired and wireless mice.",
  },
  {
    icon: "/icons/acc-other.svg",
    name: "Other accessories",
    line: "If it is a laptop or mobile accessory, ask us.",
  },
];

/* Shop-stock image groups (generic categories only, as in the copy file).
   No text under the figures — the category names appear in the 8 cards
   below (theme-spec §10.5). */
const ACC_GROUPS = [
  {
    img: "/images/acc-audio.png",
    alt: "Wired handsfree, a coiled cable and a power adapter",
  },
  { img: "/images/acc-buds.png", alt: "Wireless earbuds with a charging case" },
  { img: "/images/acc-keyboard-mouse.png", alt: "A keyboard and a mouse" },
  {
    img: "/images/acc-other.png",
    alt: "A laptop stand, a USB hub and a cleaning cloth",
  },
];

const NAV = [
  { href: "#repairs", label: "Repairs" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#shop", label: "Shop" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Visit us" },
];

/* Section heading (theme-spec §3.1/§4): H2 stands alone — no eyebrow
   anywhere on the page. H2 → intro 12px; intro → content 32px mobile,
   48px desktop. */
function SectionHeading({
  title,
  intro,
  center,
}: {
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <Reveal>
      <div className={`section-heading ${center ? "text-center" : ""}`}>
        <h2 className="mb-3 text-[24px] font-normal leading-[30px] tracking-[-0.025em] lg:text-[32px] lg:leading-[40px]">
          {title}
        </h2>
        {intro ? (
          <p
            className={`mb-8 max-w-[640px] text-base leading-[26px] text-text lg:mb-12 ${
              center ? "mx-auto" : ""
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <PhoneActionBar />

      <main id="main">
        <Hero />

        {/* ---------- Trust pillars ---------- */}
        <section className="trust-pillars mx-auto w-[min(100%-48px,1280px)] scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-6">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 70} className="h-full">
                <div className="h-full border border-line bg-card p-6 lg:p-8">
                  <ImgTile src={p.icon} alt="" />
                  <h3 className="mb-1.5 text-[18px] font-medium leading-[26px] lg:text-[20px] lg:leading-[28px]">
                    {p.title}
                  </h3>
                  <p className="text-base leading-[26px] text-text">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <LaptopDiagram />

        {/* ---------- What we repair ---------- */}
        <section
          id="repairs"
          className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
        >
          <div className="shell">
            <SectionHeading
              title="Whatever’s wrong. Let’s make it right."
              intro="If it is a laptop problem, we fix it. Pick your problem below — or just message us on WhatsApp and tell us what is wrong."
            />
            <div className="repair-grid">
              {REPAIRS.map((r, i) => (
                <Reveal
                  key={r.title}
                  delay={(i % 3) * 70}
                  mobileDelay={0}
                  className="h-full"
                >
                  <article className="repair-card">
                    <span className="repair-index">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ImgTile src={r.icon} alt="" />
                    <h3 className="mb-1.5 text-[18px] font-medium leading-[26px] lg:text-[20px] lg:leading-[28px]">
                      {r.title}
                    </h3>
                    <p className="mb-2 text-base leading-[26px] text-text">
                      {r.symptom}
                    </p>
                    <details className="repair-more">
                      <summary>
                        How we help <span>+</span>
                      </summary>
                      <p>{r.fix}</p>
                    </details>
                    <a
                      href={WA}
                      className="link-draw inline-flex min-h-11 items-center self-start text-base font-medium text-accent-text"
                    >
                      Ask on WhatsApp →
                    </a>
                  </article>
                </Reveal>
              ))}
              <Reveal delay={70} mobileDelay={0} className="h-full">
                <article className="repair-card repair-card--contact bg-ink text-white">
                  <h3 className="mb-1.5 text-[20px] font-medium leading-[28px]">
                    Something else wrong?
                  </h3>
                  <p className="mb-4 flex-1 text-base leading-[26px] text-muted-dark">
                    Tell us on WhatsApp and we will tell you if we can fix it.
                  </p>
                  <a
                    href={WA}
                    className="btn-anim inline-flex min-h-12 items-center justify-center rounded-[2px] bg-whatsapp px-6 text-base font-medium text-wa-text transition-colors hover:bg-wa-hover"
                  >
                    WhatsApp {PHONE}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section
          id="how-it-works"
          className="mx-auto w-[min(100%-48px,1280px)] scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
        >
          <SectionHeading
            title="Four steps. No surprises."
            intro="No forms, no booking system. Just message us or walk in."
          />
          <HowLine>
            <ol className="grid gap-5 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.title}
                  delay={i * 80}
                  mobileDelay={i * 60}
                  mobileMaxWidth={1024}
                >
                  <div className="flex gap-3.5 lg:flex-col">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-text text-[18px] font-medium text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="mb-1 text-[18px] font-medium leading-[26px]">
                        {s.title}
                      </h3>
                      <p className="text-base leading-[26px] text-text">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </HowLine>
        </section>

        {/* ---------- Shop stock ---------- */}
        <section
          id="shop"
          className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
        >
          <div className="shell">
            <SectionHeading
              title="Everything under one roof."
              intro="Laptop and mobile accessories, in the shop. Ask on WhatsApp to confirm stock before you come."
            />
            <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:mb-12 lg:gap-6">
              {ACC_GROUPS.map((g, i) => (
                <Reveal
                  key={g.img}
                  delay={i * 70}
                  mobileDelay={(i % 2) * 70}
                  mobileMaxWidth={1024}
                  className="h-full"
                >
                  <figure className="h-full overflow-hidden border border-line bg-card">
                    <ParallaxFigure src={g.img} alt={g.alt} />
                  </figure>
                </Reveal>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-6">
              {ACCESSORIES.map((a, i) => (
                <Reveal
                  key={a.name}
                  delay={(i % 4) * 60}
                  mobileDelay={(i % 2) * 60}
                  mobileMaxWidth={1024}
                  className="h-full"
                >
                  <article className="card-lift flex h-full flex-col border border-line bg-card p-6 lg:p-8">
                    <ImgTile src={a.icon} alt="" />
                    <h3 className="mb-1 text-[18px] font-medium leading-[26px] lg:text-[20px] lg:leading-[28px]">
                      {a.name}
                    </h3>
                    <p className="mb-2.5 flex-1 text-base leading-[26px] text-text">
                      {a.line}
                    </p>
                    <a
                      href={WA}
                      className="link-draw inline-flex min-h-11 items-center self-start text-base font-medium text-accent-text"
                    >
                      Ask on WhatsApp to confirm stock
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 text-sm leading-5 text-muted">
              Stock changes — ask on WhatsApp to confirm before you come. No
              prices listed — the shop will confirm on WhatsApp.
            </p>
          </div>
        </section>

        {/* ---------- Before / after ---------- */}
        <BeforeAfter />

        {/* ---------- Why Tech Dealz ---------- */}
        <section className="editorial-section mx-auto w-[min(100%-48px,1280px)] scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]">
          <div className="grid gap-7 lg:grid-cols-[55fr_45fr]">
            <Reveal>
              <div>
                <SectionHeading title="A real repair bench. A shop you can visit." />
                <WhyWords />
                <ul className="mt-4">
                  {[
                    "Every type of laptop repair, in one shop",
                    "Free diagnosis — know the problem before you decide",
                    "Warranty depends on the repair — ask us before we start",
                    "Laptop and mobile accessories under one roof",
                    "A real shop you can visit — Shop 24k, Usmania Tower, Rehmat Market",
                  ].map((item) => (
                    <li
                      key={item}
                      className="relative py-3 pl-[30px] text-base font-medium leading-[26px] text-text"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/icons/util-check.svg"
                        alt=""
                        aria-hidden="true"
                        width={20}
                        height={20}
                        className="absolute left-0 top-[13px] h-5 w-5"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full bg-ink-2 p-6 text-white lg:p-8">
                <h3 className="mb-1 text-[20px] font-medium leading-[28px]">
                  Tech Dealz
                </h3>
                <p className="mb-5 text-sm text-muted-dark">
                  Run by Muhammad Arsal
                </p>
                <div className="border-t border-line-dark py-2.5">
                  <small className="block text-[13px] text-muted-dark">
                    Address
                  </small>
                  <b className="text-base font-medium">
                    Shop 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore
                  </b>
                </div>
                <div className="border-t border-line-dark py-2.5">
                  <small className="block text-[13px] text-muted-dark">
                    Hours
                  </small>
                  <b className="text-base font-medium">
                    Monday–Sunday, 1–11 PM
                  </b>
                </div>
                <div className="border-t border-line-dark py-2.5">
                  <small className="block text-[13px] text-muted-dark">
                    Phone / WhatsApp
                  </small>
                  <b className="text-base font-medium">{PHONE}</b>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section className="editorial-section mx-auto w-[min(100%-48px,1280px)] scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]">
          <SectionHeading title="4.9 stars. 30 reviews. One shop." center />
          <Reveal>
            <div className="mx-auto max-w-[560px] border border-line bg-card px-6 py-8 text-center">
              <div
                className="stars-pop text-[28px] tracking-[4px] text-star"
                aria-label="Rated 4.9 out of 5 stars"
              >
                ★★★★★
              </div>
              <div className="mt-2 text-[32px] font-medium leading-[38px] text-text lg:text-[38px] lg:leading-[44px]">
                <CountUp />
              </div>
              <p className="mb-5 text-base leading-[26px] text-text">
                stars from 30 reviews on MyKarigar
              </p>
              <a
                href={MYKARIGAR}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-anim inline-flex min-h-12 items-center justify-center rounded-[2px] border border-[#C9D2DC] px-5 text-base font-medium text-text"
              >
                Read the reviews on MyKarigar →
              </a>
            </div>
          </Reveal>
          {/* Phase 8 — auto-scrolling slider of verified review content
              only (see app/reviews.ts). No invented quotes or names. */}
          <Reveal>
            <div className="mt-8 lg:mt-12">
              <ReviewsSlider />
            </div>
          </Reveal>
        </section>

        {/* ---------- FAQ ---------- */}
        <section
          id="faq"
          className="scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
        >
          <div className="shell">
            <SectionHeading title="Questions? Answered." />
            <Faq />
          </div>
        </section>

        {/* ---------- Visit us ---------- */}
        <section
          id="visit"
          className="mx-auto w-[min(100%-48px,1280px)] scroll-mt-[72px] pb-12 pt-24 lg:scroll-mt-[88px] lg:pb-[72px] lg:pt-[120px]"
        >
          <SectionHeading title="Come to the shop." />
          <p className="type-moment">
            <a href={MAP} target="_blank" rel="noopener noreferrer">
              Rehmat Market, Wapda Town
            </a>
          </p>
          <Reveal>
            <div
              id="visit-card"
              className="bg-ink p-6 text-white lg:grid lg:grid-cols-2 lg:gap-8 lg:p-8"
            >
              <div>
                <h3 className="mb-1 flex items-center gap-2 text-lg font-medium">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/util-pin.svg"
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                  Address
                </h3>
                <p className="mb-3 text-lg font-medium leading-[26px]">
                  Shop No. 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore
                </p>
                <p className="mb-1.5 text-muted-dark">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/util-clock.svg"
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="mr-2 inline h-5 w-5 align-[-4px]"
                  />
                  Hours — Monday–Sunday, 1–11 PM
                </p>
                <p className="mb-5 mt-3 text-[20px] font-medium leading-[28px] text-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/util-phone.svg"
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="mr-2 inline h-5 w-5 align-[-4px]"
                  />
                  {PHONE}
                </p>
              </div>
              <div>
                <div className="flex flex-col gap-3 lg:flex-row">
                  <a
                    href={WA}
                    className="btn-anim inline-flex min-h-12 items-center justify-center rounded-[2px] bg-whatsapp px-6 text-base font-medium text-wa-text transition-colors hover:bg-wa-hover"
                  >
                    WhatsApp {PHONE}
                  </a>
                  <a
                    href={TEL}
                    className="btn-anim inline-flex min-h-12 items-center justify-center rounded-[2px] border border-white/40 px-6 text-base font-medium text-white"
                  >
                    Call {PHONE}
                  </a>
                </div>
                <div className="mt-5">
                  <a
                    href={MAP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw block w-fit py-1.5 text-[15px] font-medium text-accent"
                  >
                    Open in Google Maps →
                  </a>
                  <a
                    href={IG_MAIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-1.5 text-sm text-muted-dark"
                  >
                    @techdealz24k
                  </a>
                  <a
                    href={IG_SECOND}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-1.5 text-sm text-muted-dark"
                  >
                    @techdealzpk
                  </a>
                </div>
              </div>
              {/* Phase 8 — embedded map of the plus-code location
                  (C797+JX Lahore). Lazy-loaded; the shop has no Google
                  Maps listing of its own. */}
              <div className="mt-6 border border-line-dark lg:col-span-2 lg:mt-0">
                <iframe
                  src={MAP_EMBED}
                  title="Map showing Tech Dealz in Rehmat Market, Wapda Town, Lahore"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="block h-[280px] w-full lg:h-[400px]"
                />
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="bg-ink py-10 text-muted-dark lg:py-14">
        <Reveal>
          <div className="shell">
            <a
              href="#home"
              className="inline-block"
              aria-label="Tech Dealz — home"
            >
              {/* Real logo (white artwork, transparent) on the dark ink footer. */}
              <img
                src="/tech-dealz-logo-light.png"
                alt="Tech Dealz"
                width={1024}
                height={1024}
                className="h-16 w-auto lg:h-20"
              />
            </a>
            <div className="mt-8 grid gap-8 lg:grid-cols-3">
              <div>
                <p className="mb-2 text-[13px] font-medium leading-4 text-muted-dark">
                  Visit
                </p>
                <p className="text-base leading-[26px]">
                  <a
                    href={MAP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline"
                  >
                    Shop No. 24k, Usmania Tower, Rehmat Market, Wapda Town,
                    Lahore
                  </a>
                </p>
                <p className="mt-1 text-base leading-[26px] text-muted-dark">
                  Mon–Sun 1–11 PM
                </p>
              </div>
              <div>
                <p className="mb-2 text-[13px] font-medium leading-4 text-muted-dark">
                  Contact
                </p>
                <p className="text-base leading-[26px]">
                  <a
                    href={TEL}
                    className="font-medium text-white hover:underline"
                  >
                    {PHONE}
                  </a>
                </p>
                <p className="mt-1 text-base leading-[26px]">
                  <a href={WA} className="text-muted-dark hover:text-white">
                    WhatsApp {PHONE}
                  </a>
                </p>
                <p className="mt-1 text-base leading-[26px]">
                  Instagram:{" "}
                  <a
                    href={IG_MAIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-dark hover:text-white"
                  >
                    @techdealz24k
                  </a>{" "}
                  ·{" "}
                  <a
                    href={IG_SECOND}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-dark hover:text-white"
                  >
                    @techdealzpk
                  </a>
                </p>
              </div>
              <div>
                <p className="mb-2 text-[13px] font-medium leading-4 text-muted-dark">
                  Explore
                </p>
                <nav className="flex flex-col gap-2" aria-label="Footer">
                  {NAV.map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      className="w-fit text-base leading-[26px] text-muted-dark hover:text-white"
                    >
                      {n.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
            <p className="mt-10 border-t border-line-dark pt-5 text-[13px] leading-5 text-muted-dark">
              Tech Dealz · 2026 — visit the shop for repair and accessories.
            </p>
            <p className="mt-3 font-pathway text-[13px] font-semibold leading-5 text-accent">
              Designed by{" "}
              <a
                href="https://hanzlaahmad.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Hanzla Ahmad
              </a>
            </p>
          </div>
        </Reveal>
      </footer>
    </>
  );
}
