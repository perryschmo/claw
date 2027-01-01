import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="py-5">
      <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-1 text-[30px] leading-none no-underline" aria-label="Rev Claw home">
          <span className="font-script font-semibold">Rev</span>
          <span className="font-bold tracking-wide">CLAW</span>
          <svg viewBox="0 0 40 40" aria-hidden="true" className="ml-2 h-[30px] w-[30px]">
            <path fill="#2f4f91" d="M20 0l4 12 11-6-6 11 12 3-12 4 6 11-11-6-4 12-4-12-11 6 6-11L1 20l12-3-6-11 11 6z" />
          </svg>
        </Link>
        <Link
          href="/host"
          className="rounded-full border-2 border-blue bg-blue px-5 py-2.5 text-base font-semibold text-cream no-underline hover:bg-blue-dark"
        >
          Become a host
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="px-6 py-7 text-center text-[15px]">
      <div className="mx-auto flex max-w-[1040px] flex-col gap-2">
        <p>© Rev Claw. Partnership series.</p>
        <p>
          <Link href="/scan" className="underline underline-offset-4">
            Machine QR page
          </Link>
          {" · "}
          <Link href="/qr" className="underline underline-offset-4">
            Print the QR code
          </Link>
          {" · "}
          <a href="mailto:contact@rev-claw.com" className="underline underline-offset-4">
            contact@rev-claw.com
          </a>
        </p>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
