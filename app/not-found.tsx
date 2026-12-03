export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-5 py-14 text-center text-white">
      <a href="/" className="mb-6 text-xl font-extrabold tracking-[-0.02em]">
        Tech <span className="text-accent">Dealz</span>
      </a>
      <h1 className="mb-3 text-[26px] font-extrabold leading-[32px]">
        This page could not be found.
      </h1>
      <p className="mb-6 max-w-[480px] text-muted-dark">
        The page you are looking for is not here. Go back to the shop page or
        message us on WhatsApp.
      </p>
      <div className="flex flex-col gap-3">
        <a
          href="/"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-whatsapp px-[22px] text-base font-bold text-wa-text"
        >
          Back to Tech Dealz
        </a>
        <a
          href="https://wa.me/923324440702"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-[22px] text-base font-bold text-white"
        >
          WhatsApp 0332 4440702
        </a>
      </div>
    </main>
  );
}
