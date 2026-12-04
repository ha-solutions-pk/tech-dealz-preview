import type { Metadata, Viewport } from "next";
import { Albert_Sans, Pathway_Extreme } from "next/font/google";
import "./globals.css";

const albert = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-albert",
  display: "swap",
});

// Site owner's own brand font — used ONLY for his "Designed by" credit
// in the footer, never for any client-site text (theme-spec: Albert Sans only).
const pathway = Pathway_Extreme({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-pathway-extreme",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FBFAF7",
};

export const metadata: Metadata = {
  title:
    "Tech Dealz — Laptop Repair & Accessories | Rehmat Market, Wapda Town, Lahore",
  description:
    "Laptop repair and accessories at Shop 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore. Free diagnosis, every type of laptop repair, open 1–11 PM. WhatsApp 0332 4440702.",
  icons: { icon: "/tech-dealz-logo-clean.png" },
  other: {
    "page-type": "place",
    "site-kind": "other",
    "page-kind": "place",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-type="place"
      data-radius="soft"
      className={`${albert.variable} ${pathway.variable} h-full scroll-smooth`}
    >
      <head>
        {/* Marks JS as running before paint (motion-spec §7.1 option a):
            the .js-gated styles (e.g. closed FAQ answers) only hide
            content when a script is actually running. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js")',
          }}
        />
      </head>
      <body className="min-h-full bg-paper font-sans text-text antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
