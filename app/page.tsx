import Faq from "./faq";
import Reveal from "./reveal";

const WA = "https://wa.me/923324440702";
const TEL = "tel:+923324440702";
const PHONE = "0332 4440702";
const MAP =
  "https://www.google.com/maps/search/?api=1&query=C797%2BJX+Lahore";
const MYKARIGAR = "https://www.mykarigar.pk/vendor/tech-dealz";
const IG_MAIN = "https://www.instagram.com/techdealz24k/";
const IG_SECOND = "https://www.instagram.com/techdealzpk/";

/* ---------- icons: standalone SVG files in public/icons/ ---------- */
function ImgTile({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="icon-tile mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent-soft">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={20} height={20} loading="lazy" className="h-5 w-5" />
    </div>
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
      symptom:
        "Windows won't start, full of errors, or needs a fresh install.",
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
  { icon: "/icons/acc-handsfree.svg", name: "Handsfree", line: "Wired handsfree for calls and music." },
  { icon: "/icons/acc-cable.svg", name: "Cable", line: "Charging and data cables." },
  { icon: "/icons/acc-adapter.svg", name: "Adapter", line: "Chargers and power adapters." },
  { icon: "/icons/acc-buds.svg", name: "Buds", line: "Wireless earbuds." },
  { icon: "/icons/acc-airpods.svg", name: "AirPods", line: "AirPods and wireless audio." },
  { icon: "/icons/acc-keyboard.svg", name: "Keyboard", line: "Keyboards for laptop and desktop use." },
  { icon: "/icons/acc-mouse.svg", name: "Mouse", line: "Wired and wireless mice." },
  { icon: "/icons/acc-other.svg", name: "Other accessories", line: "If it is a laptop or mobile accessory, ask us." },
];

/* Shop-stock illustration groups (generic categories only, as in the copy file) */
const ACC_GROUPS = [
  { img: "/images/acc-audio.png", label: "Handsfree · Cable · Adapter", alt: "Illustration of wired handsfree, a coiled cable and a power adapter" },
  { img: "/images/acc-buds.png", label: "Buds · AirPods", alt: "Illustration of wireless earbuds with a charging case" },
  { img: "/images/acc-keyboard-mouse.png", label: "Keyboard · Mouse", alt: "Illustration of a keyboard and a mouse" },
  { img: "/images/acc-other.png", label: "Other accessories", alt: "Illustration of a laptop stand, a USB hub and a cleaning cloth" },
];

const NAV = [
  { href: "#repairs", label: "Repairs" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#shop", label: "Shop" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Visit us" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  center,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <Reveal>
      <div className={center ? "text-center" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mb-3 text-[26px] font-extrabold leading-[32px] tracking-[-0.02em] lg:text-4xl lg:leading-[44px]">
          {title}
        </h2>
        {intro ? (
          <p className="mb-7 max-w-[640px] text-base leading-[26px] text-muted lg:mb-9">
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
      {/* ---------- Header (slim, sticky) ---------- */}
      <header className="sticky top-0 z-10 border-b border-card-border bg-ink">
        <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between px-5 lg:h-[68px] lg:px-8">
          <a
            href="#home"
            className="text-xl font-extrabold tracking-[-0.02em] text-white"
          >
            Tech <span className="text-accent">Dealz</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-[15px] text-muted-dark transition-colors hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={TEL}
              className="btn-anim hidden min-h-11 items-center justify-center rounded-xl border border-white/40 px-4 text-[15px] font-bold text-white lg:inline-flex"
            >
              Call
            </a>
            <a
              href={WA}
              className="btn-anim inline-flex min-h-11 items-center justify-center rounded-xl bg-whatsapp px-4 text-[15px] font-bold text-wa-text transition-colors hover:bg-wa-hover"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main id="home">
        {/* ---------- Hero ---------- */}
        <section className="hero-bg relative overflow-hidden text-white">
          <div
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent opacity-[0.12] blur-3xl"
          />
          <div className="relative mx-auto max-w-[1120px] px-5 py-14 lg:px-8 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[55%_45%] lg:items-center">
              <div>
                <p className="enter d1 mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
                  Laptop repair &amp; accessories · Rehmat Market, Wapda Town
                </p>
                <h1 className="enter d2 max-w-[560px] text-[34px] font-extrabold leading-10 tracking-[-0.02em] lg:text-[56px] lg:leading-[60px]">
                  <span className="block">Laptop fixed.</span>
                  <span className="block">Right here in</span>
                  <span className="block">
                    <span className="h1-underline">Wapda Town.</span>
                  </span>
                </h1>
                <p className="enter d3 mt-4 max-w-[480px] text-[17px] leading-7 text-muted-dark">
                  Laptop repair and accessories at Shop 24k, Usmania Tower,
                  Rehmat Market — message us on WhatsApp first, or walk in.
                </p>
                <div className="enter d4 mt-6 flex flex-col gap-3 lg:flex-row">
                  <a
                    href={WA}
                    className="btn-anim inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text transition-colors hover:bg-wa-hover"
                  >
                    WhatsApp {PHONE}
                  </a>
                  <a
                    href="#visit"
                    className="btn-anim inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-[22px] text-base font-bold text-white"
                  >
                    Visit the shop →
                  </a>
                </div>
              </div>
              <div className="enter d3 relative overflow-hidden rounded-2xl border border-[#243247] bg-ink-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-repair.png"
                  alt="Illustration of a laptop being repaired, with tools on a bench"
                  width={1920}
                  height={1200}
                  className="hero-img block h-auto w-full"
                />
                <p className="px-5 pb-4 pt-1 text-center text-[13px] text-muted-dark">
                  Illustration — not a photo of the shop.
                </p>
              </div>
            </div>

            {/* Trust strip — only the four verified facts */}
            <div className="enter d6 mt-8 grid grid-cols-2 gap-5 border-t border-card-border pt-5 lg:mt-12 lg:grid-cols-4">
              <div>
                <b className="block text-base text-white">
                  <span className="text-star">★</span> 4.9
                </b>
                <span className="text-sm text-muted-dark">
                  on MyKarigar (30 reviews)
                </span>
              </div>
              <div>
                <b className="block text-base text-white">Mon–Sun</b>
                <span className="text-sm text-muted-dark">1–11 PM</span>
              </div>
              <div>
                <b className="block text-base text-white">Rehmat Market</b>
                <span className="text-sm text-muted-dark">
                  Wapda Town, Lahore
                </span>
              </div>
              <div>
                <b className="block text-base text-white">{PHONE}</b>
                <span className="text-sm text-muted-dark">WhatsApp / Call</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Trust pillars ---------- */}
        <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 70} className="h-full">
                <div className="card-lift h-full rounded-[14px] border border-line bg-paper p-5">
                  <ImgTile src={p.icon} alt="" />
                  <h3 className="mb-1.5 text-base font-bold leading-[22px]">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-5 text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- What we repair ---------- */}
        <section
          id="repairs"
          className="scroll-mt-[76px] bg-bg py-14 lg:py-[88px]"
        >
          <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
            <SectionHeading
              eyebrow="What we repair"
              title="One shop. Every laptop problem. Every day."
              intro="If it is a laptop problem, we fix it. Pick your problem below — or just message us on WhatsApp and tell us what is wrong."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {REPAIRS.map((r, i) => (
                <Reveal key={r.title} delay={(i % 3) * 70} className="h-full">
                  <article className="card-lift flex h-full min-h-[168px] flex-col rounded-[14px] border border-line bg-paper p-5">
                    <ImgTile src={r.icon} alt="" />
                    <h3 className="mb-1.5 text-lg font-bold leading-6">
                      {r.title}
                    </h3>
                    <p className="mb-2 text-[15px] leading-[22px] text-muted">
                      {r.symptom}
                    </p>
                    <p className="mb-3.5 flex-1 text-[15px] leading-[22px]">
                      {r.fix}
                    </p>
                    <a
                      href={WA}
                      className="link-draw flex min-h-12 items-center border-t border-line text-[15px] font-bold text-accent-dark"
                    >
                      Ask on WhatsApp →
                    </a>
                  </article>
                </Reveal>
              ))}
              <Reveal delay={70} className="h-full">
                <article className="card-lift flex h-full min-h-[168px] flex-col rounded-[14px] border border-ink bg-ink p-5 text-white">
                  <h3 className="mb-1.5 text-lg font-bold leading-6">
                    Something else wrong?
                  </h3>
                  <p className="mb-4 flex-1 text-[15px] leading-[22px] text-muted-dark">
                    Tell us on WhatsApp and we will tell you if we can fix it.
                  </p>
                  <a
                    href={WA}
                    className="btn-anim inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text transition-colors hover:bg-wa-hover"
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
          className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]"
        >
          <SectionHeading
            eyebrow="How it works"
            title="Four steps. No surprises."
            intro="No forms, no booking system. Just message us or walk in."
          />
          <ol className="grid gap-5 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80}>
                <div className="flex gap-3.5 lg:flex-col">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 text-base font-bold">{s.title}</h3>
                    <p className="text-[15px] leading-[22px] text-muted">
                      {s.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* ---------- Shop stock ---------- */}
        <section id="shop" className="scroll-mt-[76px] bg-bg py-14 lg:py-[88px]">
          <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
            <SectionHeading
              eyebrow="What we have in the shop"
              title="Everything under one roof."
              intro="Laptop and mobile accessories, in the shop. Ask on WhatsApp to confirm stock before you come."
            />
            <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {ACC_GROUPS.map((g, i) => (
                <Reveal key={g.label} delay={i * 70} className="h-full">
                  <figure className="card-lift h-full overflow-hidden rounded-[14px] border border-line bg-paper">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.img}
                      alt={g.alt}
                      width={1600}
                      height={1200}
                      loading="lazy"
                      className="block aspect-[4/3] h-auto w-full object-cover"
                    />
                    <figcaption className="px-4 py-3 text-sm font-bold leading-5">
                      {g.label}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <p className="mb-7 text-[13px] leading-5 text-muted lg:mb-9">
              Illustrations — drawings of the kinds of accessories in the
              shop, not photos of specific stock.
            </p>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {ACCESSORIES.map((a, i) => (
                <Reveal key={a.name} delay={(i % 4) * 60} className="h-full">
                  <article className="card-lift h-full rounded-[14px] border border-line bg-paper p-4">
                    <ImgTile src={a.icon} alt="" />
                    <h3 className="mb-1 text-base font-bold leading-6">
                      {a.name}
                    </h3>
                    <p className="mb-2.5 text-sm leading-5 text-muted">
                      {a.line}
                    </p>
                    <a
                      href={WA}
                      className="link-draw flex min-h-11 items-center self-start text-sm font-bold text-accent-dark"
                    >
                      Ask on WhatsApp to confirm stock
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-5 text-muted">
              Stock changes — ask on WhatsApp to confirm before you come. No
              prices listed — the shop will confirm on WhatsApp.
            </p>
          </div>
        </section>

        {/* ---------- Before / after (illustrations, not photos) ---------- */}
        <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
          <SectionHeading
            eyebrow="Before / after"
            title="Your device, like brand new."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            <Reveal className="h-full">
              <figure className="card-lift h-full overflow-hidden rounded-2xl border border-line bg-ink-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/before-after-cracked.png"
                  alt="Illustration of a laptop with a cracked screen"
                  width={1792}
                  height={1344}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <figcaption className="flex items-center justify-between gap-3 px-5 py-4">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                    Before
                  </span>
                  <span className="text-sm text-muted-dark">Cracked screen</span>
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={90} className="h-full">
              <figure className="card-lift h-full overflow-hidden rounded-2xl border border-line bg-ink-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/before-after-fixed.png"
                  alt="Illustration of a laptop with a fixed screen"
                  width={1824}
                  height={1376}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <figcaption className="flex items-center justify-between gap-3 px-5 py-4">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                    After
                  </span>
                  <span className="text-sm text-muted-dark">Fixed screen</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
          <p className="mt-5 text-[13px] leading-5 text-muted">
            Illustrations — drawings of a cracked and a fixed screen, not
            photos of a real repair.
          </p>
        </section>

        {/* ---------- Why Tech Dealz ---------- */}
        <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
          <div className="grid gap-7 lg:grid-cols-[55%_45%]">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Why Tech Dealz"
                  title="A real repair bench. A shop you can visit."
                />
                <p className="mb-4 max-w-[640px] text-base leading-[26px] text-muted">
                  Tech Dealz is a repair shop in Rehmat Market, Wapda Town, run
                  by Muhammad Arsal. We repair every type of laptop problem —
                  screen, battery, keyboard, motherboard, and more — and we keep
                  laptop and mobile accessories in the shop. Diagnosis is free,
                  and you can walk in any day from 1 to 11 PM.
                </p>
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
                      className="relative py-2 pl-[30px] font-semibold"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/icons/util-check.svg"
                        alt=""
                        aria-hidden="true"
                        width={20}
                        height={20}
                        className="absolute left-0 top-[9px] h-5 w-5"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-2xl bg-ink-2 p-7 text-white">
                <h3 className="mb-1 text-xl font-extrabold">Tech Dealz</h3>
                <p className="mb-5 text-muted-dark">Run by Muhammad Arsal</p>
                <div className="border-t border-[#243247] py-2.5">
                  <small className="block text-[13px] text-muted-dark">
                    Address
                  </small>
                  <b className="text-base">
                    Shop 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore
                  </b>
                </div>
                <div className="border-t border-[#243247] py-2.5">
                  <small className="block text-[13px] text-muted-dark">
                    Hours
                  </small>
                  <b className="text-base">Monday–Sunday, 1–11 PM</b>
                </div>
                <div className="border-t border-[#243247] py-2.5">
                  <small className="block text-[13px] text-muted-dark">
                    Phone / WhatsApp
                  </small>
                  <b className="text-base">{PHONE}</b>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
          <SectionHeading
            eyebrow="Reviews"
            title="4.9 stars. 30 reviews. One shop."
            center
          />
          <Reveal>
            <div className="mx-auto max-w-[560px] rounded-2xl border border-line bg-paper px-6 py-8 text-center">
              <div
                className="stars-pop text-[28px] tracking-[4px] text-star"
                aria-label="Rated 4.9 out of 5 stars"
              >
                ★★★★★
              </div>
              <div className="mt-2 text-[44px] font-extrabold leading-[52px]">
                4.9
              </div>
              <p className="mb-5 text-muted">stars from 30 reviews on MyKarigar</p>
              <a
                href={MYKARIGAR}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-anim inline-flex min-h-12 items-center justify-center rounded-xl border border-[#C9D2DC] px-5 text-base font-bold text-text"
              >
                Read the reviews on MyKarigar →
              </a>
            </div>
          </Reveal>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="scroll-mt-[76px] bg-bg py-14 lg:py-[88px]">
          <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
            <SectionHeading eyebrow="FAQ" title="Questions? Answered." />
            <Faq />
          </div>
        </section>

        {/* ---------- Visit us ---------- */}
        <section
          id="visit"
          className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]"
        >
          <SectionHeading eyebrow="Visit us" title="Come to the shop." />
          <Reveal>
            <div className="rounded-[18px] bg-ink p-6 text-white lg:grid lg:grid-cols-2 lg:gap-8 lg:p-8">
              <div>
                <h3 className="mb-1 flex items-center gap-2 text-lg font-bold">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/util-pin.svg" alt="" aria-hidden="true" width={20} height={20} className="h-5 w-5" />
                  Address
                </h3>
                <p className="mb-3 text-lg font-bold leading-[26px]">
                  Shop No. 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore
                </p>
                <p className="mb-1.5 text-muted-dark">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/util-clock.svg" alt="" aria-hidden="true" width={20} height={20} className="mr-2 inline h-5 w-5 align-[-4px]" />
                  Hours — Monday–Sunday, 1–11 PM
                </p>
                <p className="mb-5 mt-3 text-xl font-extrabold text-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/util-phone.svg" alt="" aria-hidden="true" width={20} height={20} className="mr-2 inline h-5 w-5 align-[-4px]" />
                  {PHONE}
                </p>
              </div>
              <div>
                <div className="flex flex-col gap-3 lg:flex-row">
                  <a
                    href={WA}
                    className="btn-anim inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text transition-colors hover:bg-wa-hover"
                  >
                    WhatsApp {PHONE}
                  </a>
                  <a
                    href={TEL}
                    className="btn-anim inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-[22px] text-base font-bold text-white"
                  >
                    Call {PHONE}
                  </a>
                </div>
                <div className="mt-5">
                  <a
                    href={MAP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw block w-fit py-1.5 text-[15px] font-bold text-accent"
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
            </div>
          </Reveal>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="bg-ink py-10 text-muted-dark lg:py-14">
        <div className="mx-auto max-w-[1120px] px-5 text-sm lg:px-8">
          <a href="#home" className="mb-3 block text-xl font-extrabold text-white">
            Tech <span className="text-accent">Dealz</span>
          </a>
          <p>
            Shop No. 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore ·
            Mon–Sun 1–11 PM · {PHONE}
          </p>
          <nav
            className="my-4 flex flex-wrap gap-5"
            aria-label="Footer"
          >
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <p>
            Instagram:{" "}
            <a href={IG_MAIN} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              @techdealz24k
            </a>{" "}
            ·{" "}
            <a href={IG_SECOND} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              @techdealzpk
            </a>
          </p>
          <p className="mt-4 text-[13px] text-[#5A6575]">
            Portfolio showcase — visit the shop for repair and accessories.
          </p>
        </div>
      </footer>
    </>
  );
}
