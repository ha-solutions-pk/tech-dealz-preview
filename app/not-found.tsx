import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 py-24 text-center text-white">
      <Link href="/" className="mb-6 text-[20px] font-medium leading-7">
        Tech <span className="text-accent">Dealz</span>
      </Link>
      <h1 className="mb-3 text-[24px] font-normal leading-[30px] tracking-[-0.025em]">
        This page could not be found.
      </h1>
      <p className="mb-6 max-w-[480px] text-[18px] leading-[28px] text-muted-dark">
        The page you are looking for is not here. Go back to the shop page or
        message us on WhatsApp.
      </p>
      <div className="flex flex-col gap-3">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-[2px] bg-whatsapp px-6 text-base font-medium text-wa-text"
        >
          Back to Tech Dealz
        </Link>
        <a
          href="https://wa.me/923324440702"
          className="inline-flex min-h-12 items-center justify-center rounded-[2px] border border-white/40 px-6 text-base font-medium text-white"
        >
          WhatsApp 0332 4440702
        </a>
      </div>
    </main>
  );
}
