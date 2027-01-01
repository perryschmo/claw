import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

export default function ScanPage() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-[760px] gap-8 px-6 py-12">
        <div className="text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-blue uppercase">Rev Claw machine</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Need help? Want a machine in your space?</h1>
          <p className="mx-auto mt-4 max-w-[34em] text-lg">
            Choose the form that matches why you scanned the code on the machine.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/help"
            className="rounded-[18px] border-2 border-blue bg-cream p-7 no-underline hover:bg-cream-2"
          >
            <h2 className="text-2xl font-bold">Need help?</h2>
            <p className="mt-2">Report a stuck, empty, or offline machine at this venue.</p>
          </Link>
          <Link
            href="/host"
            className="rounded-[18px] border-2 border-blue bg-blue p-7 text-cream no-underline hover:bg-blue-dark"
          >
            <h2 className="text-2xl font-bold">Want a machine in your space?</h2>
            <p className="mt-2">Ask about hosting a Rev Claw machine at your business.</p>
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
