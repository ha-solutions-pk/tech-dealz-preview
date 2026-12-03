import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Tech Dealz — Laptop Repair & Accessories | Rehmat Market, Wapda Town, Lahore",
  description:
    "Laptop repair and accessories at Shop 24k, Usmania Tower, Rehmat Market, Wapda Town, Lahore. Free diagnosis, every type of laptop repair, open 1–11 PM. WhatsApp 0332 4440702.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-paper font-sans text-text antialiased">
        {children}
      </body>
    </html>
  );
}
