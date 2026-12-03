import Faq from "./faq";

const WA = "https://wa.me/923324440702";
const TEL = "tel:+923324440702";
const PHONE = "0332 4440702";
const MAP =
  "https://www.google.com/maps/search/?api=1&query=C797%2BJX+Lahore";
const MYKARIGAR = "https://www.mykarigar.pk/vendor/tech-dealz";
const IG_MAIN = "https://www.instagram.com/techdealz24k/";
const IG_SECOND = "https://www.instagram.com/techdealzpk/";

/* ---------- inline line icons (spec §7: stroke accent, 2px, no emoji) ---------- */
const ICONS: Record<string, React.ReactNode> = {
  screen: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M2 20h20" />
    </>
  ),
  panel: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 20L21 4" />
    </>
  ),
  battery: (
    <>
      <rect x="2" y="8" width="17" height="9" rx="2" />
      <path d="M22 11v3" />
      <path d="M6 11v3M10 11v3" />
    </>
  ),
  keyboard: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M18 14h.01M9 14h6" />
    </>
  ),
  plug: (
    <>
      <path d="M9 7V3M15 7V3" />
      <path d="M7 7h10v4a5 5 0 0 1-10 0V7z" />
      <path d="M12 16v5" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1" />
      <path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3" />
    </>
  ),
  body: (
    <>
      <rect x="3" y="5" width="18" height="11" rx="2" />
      <path d="M2 19h20" />
    </>
  ),
  ram: (
    <>
      <rect x="2" y="9" width="20" height="6" rx="1" />
      <path d="M6 9V6M10 9V6M14 9V6M18 9V6M6 15v3M10 15v3M14 15v3M18 15v3" />
    </>
  ),
  ssd: (
    <>
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M7 12h4M14 12h3" />
    </>
  ),
  hdd: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  windows: (
    <>
      <rect x="3" y="3" width="8" height="8" />
      <rect x="13" y="3" width="8" height="8" />
      <rect x="3" y="13" width="8" height="8" />
      <rect x="13" y="13" width="8" height="8" />
    </>
  ),
  folder: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      <path d="M12 11v6M9 14l3 3 3-3" />
    </>
  ),
  magnifier: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.5-4.5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14a8 8 0 0 1 16 0" />
      <rect x="2" y="13" width="4" height="6" rx="1.5" />
      <rect x="18" y="13" width="4" height="6" rx="1.5" />
    </>
  ),
  bolt: <path d="M13 2L5 14h6l-1 8 8-12h-6l1-8z" />,
  earbuds: (
    <>
      <circle cx="8" cy="9" r="4" />
      <circle cx="16" cy="9" r="4" />
      <path d="M8 13v5M16 13v5" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l10-2v13" />
      <circle cx="7" cy="18" r="2.5" />
      <circle cx="17" cy="16" r="2.5" />
    </>
  ),
  mouse: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="5" />
      <path d="M12 7v3" />
    </>
  ),
  sparkle: <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" />,
};

function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className ?? "h-6 w-6"}
    >
      {ICONS[name]}
    </svg>
  );
}

function IconTile({ name }: { name: string }) {
  return (
    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent-soft text-accent-dark">
      <Icon name={name} className="h-5 w-5" />
    </div>
  );
}

/* ---------- data (copy file only) ---------- */
const PILLARS = [
  {
    icon: "magnifier",
    title: "Free diagnosis",
    text: "Know the problem before you decide on a repair.",
  },
  {
    icon: "gear",
    title: "Every type of repair",
    text: "Screen to motherboard, RAM to data recovery. All in one shop.",
  },
  {
    icon: "shield",
    title: "Warranty depends on the repair",
    text: "Ask us before we start, and we will tell you what is covered.",
  },
  {
    icon: "pin",
    title: "In Rehmat Market",
    text: "One shop, easy to find. Open 1–11 PM, every day.",
  },
];

const REPAIRS: { icon: string; title: string; symptom: string; fix: string }[] =
  [
    {
      icon: "screen",
      title: "Screen repair",
      symptom:
        "Cracked, flickering, or black screen — or lines across the display.",
      fix: "We fit a replacement screen and check the display, hinges, and camera before handing it back.",
    },
    {
      icon: "panel",
      title: "Panel change",
      symptom: "The display is damaged and needs a new panel.",
      fix: "We replace the full display panel and test brightness and colours before handing it back.",
    },
    {
      icon: "battery",
      title: "Battery replacement",
      symptom:
        "Dies quickly, only works while plugged in, or the battery is swollen.",
      fix: "We fit a new battery and check charging and backup before handing it back.",
    },
    {
      icon: "keyboard",
      title: "Keyboard replacement",
      symptom: "Keys missing, stuck, or typing the wrong letters.",
      fix: "We replace the keyboard and test every key before handing it back.",
    },
    {
      icon: "plug",
      title: "Charging port repair",
      symptom:
        "Loose charger, only charges at an angle, or not charging at all.",
      fix: "We repair or replace the charging port and check it holds the charger firmly.",
    },
    {
      icon: "chip",
      title: "Motherboard repair",
      symptom: "Won't turn on, no power, or shuts down for no reason.",
      fix: "We diagnose the board, repair or replace the faulty part, and test power-on before handing it back.",
    },
    {
      icon: "body",
      title: "Body change",
      symptom: "Cracked, bent, or broken laptop body.",
      fix: "We replace the damaged body parts and refit the screen, keyboard, and ports.",
    },
    {
      icon: "ram",
      title: "RAM",
      symptom: "Slow, freezing, or can't keep up with your work.",
      fix: "We fit more RAM to speed the laptop up — message us on WhatsApp to ask what fits your laptop.",
    },
    {
      icon: "ssd",
      title: "SSD",
      symptom: "Slow to start, or the drive has failed.",
      fix: "We fit a new SSD for faster start-up and more storage — message us on WhatsApp to ask what fits your laptop.",
    },
    {
      icon: "hdd",
      title: "HDD",
      symptom: "Old hard drive failing, noisy, or full.",
      fix: "We replace the failing hard drive with a new one.",
    },
    {
      icon: "windows",
      title: "Software / Windows install",
      symptom:
        "Windows won't start, full of errors, or needs a fresh install.",
      fix: "We install Windows and set the laptop up ready to use.",
    },
    {
      icon: "folder",
      title: "Data recovery",
      symptom:
        "Files lost, drive not opening, or a dead laptop with your work inside.",
      fix: "We recover your files where possible and hand them back to you — message us on WhatsApp first.",
    },
    {
      icon: "magnifier",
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
  { icon: "headset", name: "Handsfree", line: "Wired handsfree for calls and music." },
  { icon: "bolt", name: "Cable", line: "Charging and data cables." },
  { icon: "plug", name: "Adapter", line: "Chargers and power adapters." },
  { icon: "earbuds", name: "Buds", line: "Wireless earbuds." },
  { icon: "music", name: "AirPods", line: "AirPods and wireless audio." },
  { icon: "keyboard", name: "Keyboard", line: "Keyboards for laptop and desktop use." },
  { icon: "mouse", name: "Mouse", line: "Wired and wireless mice." },
  { icon: "sparkle", name: "Other accessories", line: "If it is a laptop or mobile accessory, ask us." },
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
              className="hidden min-h-11 items-center justify-center rounded-xl border border-white/40 px-4 text-[15px] font-bold text-white lg:inline-flex"
            >
              Call
            </a>
            <a
              href={WA}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-whatsapp px-4 text-[15px] font-bold text-wa-text transition-colors hover:bg-wa-hover"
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
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent opacity-[0.12] blur-3xl"
          />
          <div className="relative mx-auto max-w-[1120px] px-5 py-14 lg:px-8 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[55%_45%] lg:items-center">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
                  Laptop repair &amp; accessories · Rehmat Market, Wapda Town
                </p>
                <h1 className="max-w-[560px] text-[34px] font-extrabold leading-10 tracking-[-0.02em] lg:text-[56px] lg:leading-[60px]">
                  <span className="block">Laptop fixed.</span>
                  <span className="block">Right here in</span>
                  <span className="block">
                    <span className="border-b-4 border-accent pb-0.5">
                      Wapda Town.
                    </span>
                  </span>
                </h1>
                <p className="mt-4 max-w-[480px] text-[17px] leading-7 text-muted-dark">
                  Laptop repair and accessories at Shop 24k, Usmania Tower,
                  Rehmat Market — message us on WhatsApp first, or walk in.
                </p>
                <div className="mt-6 flex flex-col gap-3 lg:flex-row">
                  <a
                    href={WA}
                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text transition-colors hover:bg-wa-hover"
                  >
                    WhatsApp {PHONE}
                  </a>
                  <a
                    href="#visit"
                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-[22px] text-base font-bold text-white"
                  >
                    Visit the shop →
                  </a>
                </div>
              </div>
              <div className="flex min-h-[180px] flex-col items-center justify-center gap-3.5 rounded-2xl border border-[#243247] bg-ink-2 p-7">
                <svg
                  viewBox="0 0 180 120"
                  fill="none"
                  stroke="#00B39A"
                  strokeWidth="2"
                  opacity="0.85"
                  className="h-[120px] w-[180px]"
                  role="img"
                  aria-label="Line illustration of a laptop"
                >
                  <rect x="30" y="14" width="120" height="76" rx="6" />
                  <circle cx="42" cy="26" r="3" fill="#FFB020" stroke="none" />
                  <circle cx="54" cy="26" r="3" fill="#FFFFFF" stroke="none" />
                  <circle cx="66" cy="26" r="3" fill="#00B39A" stroke="none" />
                  <line x1="42" y1="52" x2="138" y2="52" strokeOpacity="0.5" />
                  <line x1="42" y1="66" x2="118" y2="66" strokeOpacity="0.35" />
                  <path
                    d="M14 106 H166 L176 96 H4 Z"
                    strokeOpacity="0.7"
                  />
                </svg>
                <p className="text-[13px] text-muted-dark">
                  Illustration — not a photo of the shop.
                </p>
              </div>
            </div>

            {/* Trust strip — only the four verified facts */}
            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-card-border pt-5 lg:mt-12 lg:grid-cols-4">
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
            {PILLARS.map((p) => (
              <div
                key={p.title}
                className="rounded-[14px] border border-line bg-paper p-5"
              >
                <IconTile name={p.icon} />
                <h3 className="mb-1.5 text-base font-bold leading-[22px]">
                  {p.title}
                </h3>
                <p className="text-sm leading-5 text-muted">{p.text}</p>
              </div>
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
              {REPAIRS.map((r) => (
                <article
                  key={r.title}
                  className="flex min-h-[168px] flex-col rounded-[14px] border border-line bg-paper p-5"
                >
                  <IconTile name={r.icon} />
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
                    className="flex min-h-12 items-center border-t border-line text-[15px] font-bold text-accent-dark"
                  >
                    Ask on WhatsApp →
                  </a>
                </article>
              ))}
              <article className="flex min-h-[168px] flex-col rounded-[14px] border border-ink bg-ink p-5 text-white">
                <h3 className="mb-1.5 text-lg font-bold leading-6">
                  Something else wrong?
                </h3>
                <p className="mb-4 flex-1 text-[15px] leading-[22px] text-muted-dark">
                  Tell us on WhatsApp and we will tell you if we can fix it.
                </p>
                <a
                  href={WA}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text transition-colors hover:bg-wa-hover"
                >
                  WhatsApp {PHONE}
                </a>
              </article>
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
              <li key={s.title} className="flex gap-3.5 lg:flex-col">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="mb-1 text-base font-bold">{s.title}</h3>
                  <p className="text-[15px] leading-[22px] text-muted">
                    {s.text}
                  </p>
                </div>
              </li>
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
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {ACCESSORIES.map((a) => (
                <article
                  key={a.name}
                  className="rounded-[14px] border border-line bg-paper p-4"
                >
                  <IconTile name={a.icon} />
                  <h3 className="mb-1 text-base font-bold leading-6">
                    {a.name}
                  </h3>
                  <p className="mb-2.5 text-sm leading-5 text-muted">
                    {a.line}
                  </p>
                  <a
                    href={WA}
                    className="flex min-h-11 items-center text-sm font-bold text-accent-dark"
                  >
                    Ask on WhatsApp to confirm stock
                  </a>
                </article>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-5 text-muted">
              Stock changes — ask on WhatsApp to confirm before you come. No
              prices listed — the shop will confirm on WhatsApp.
            </p>
          </div>
        </section>

        {/* ---------- Why Tech Dealz ---------- */}
        <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
          <div className="grid gap-7 lg:grid-cols-[55%_45%]">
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
                    <span
                      aria-hidden="true"
                      className="absolute left-0 font-extrabold text-accent"
                    >
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-ink-2 p-7 text-white">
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
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section className="mx-auto max-w-[1120px] scroll-mt-[76px] px-5 py-14 lg:px-8 lg:py-[88px]">
          <SectionHeading
            eyebrow="Reviews"
            title="4.9 stars. 30 reviews. One shop."
            center
          />
          <div className="mx-auto max-w-[560px] rounded-2xl border border-line bg-paper px-6 py-8 text-center">
            <div
              className="text-[28px] tracking-[4px] text-star"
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
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#C9D2DC] px-5 text-base font-bold text-text"
            >
              Read the reviews on MyKarigar →
            </a>
          </div>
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
          <div className="rounded-[18px] bg-ink p-6 text-white lg:grid lg:grid-cols-2 lg:gap-8 lg:p-8">
            <div>
              <h3 className="mb-1 text-lg font-bold">Address</h3>
              <p className="mb-3 text-lg font-bold leading-[26px]">
                Shop No. 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore
              </p>
              <p className="mb-1.5 text-muted-dark">
                Hours — Monday–Sunday, 1–11 PM
              </p>
              <p className="mb-5 mt-3 text-xl font-extrabold text-white">
                {PHONE}
              </p>
            </div>
            <div>
              <div className="flex flex-col gap-3 lg:flex-row">
                <a
                  href={WA}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text transition-colors hover:bg-wa-hover"
                >
                  WhatsApp {PHONE}
                </a>
                <a
                  href={TEL}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-[22px] text-base font-bold text-white"
                >
                  Call {PHONE}
                </a>
              </div>
              <div className="mt-5">
                <a
                  href={MAP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-1.5 text-[15px] font-bold text-accent"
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
