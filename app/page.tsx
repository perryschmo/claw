import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

export default function HomePage() {
  return (
    <SiteShell>
      <section className="py-10 pb-16">
        <div className="mx-auto grid max-w-[1040px] items-center gap-12 px-6 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="mb-5 text-[clamp(40px,6.2vw,68px)] leading-[1.02] font-bold tracking-tight">
              Add to your top line by hosting a claw machine.
            </h1>
            <p className="mb-7 max-w-[30em] text-xl">
              Host our trend driven claw machine at your business and earn a fixed or revenue-share payment. We handle the rest.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/host"
                className="rounded-full border-2 border-blue bg-blue px-6 py-3.5 font-semibold text-cream no-underline hover:bg-blue-dark"
              >
                Become a host
              </Link>
              <Link
                href="/newsletter"
                className="rounded-full border-2 border-blue px-6 py-3.5 font-semibold text-blue no-underline hover:bg-blue hover:text-cream"
              >
                Subscribe to our newsletter
              </Link>
            </div>
          </div>
          <MachineArt />
        </div>
      </section>

      <section className="bg-cream-2 py-16">
        <div className="mx-auto max-w-[1040px] px-6">
          <h2 className="mb-3 text-[clamp(30px,4.2vw,42px)] leading-tight font-bold">What you get as a host</h2>
          <p className="mb-10 max-w-[36em] opacity-90">
            A simple way to increase foot traffic and extra income, without adding work for your team.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <Benefit title="Revenue driving traffic" body="Our machine attracts young customers and parents, with social momentum driving retention." />
            <Benefit title="Risk-free revenue" body="A fixed or revenue-share payment for hosting our machine. Details available upon request." />
            <Benefit title="Full operational support" body="Fully managed. We handle installation, inventory and maintenance." />
            <Benefit title="Local search boost" body="Complimentary consultation and profile update to improve your local search visibility." />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[1040px] px-6">
          <h2 className="mb-8 text-[clamp(30px,4.2vw,42px)] leading-tight font-bold">How it works</h2>
          <ol className="grid gap-7 md:grid-cols-3">
            <Step n="1" title="Say hello" body="Send the host form and tell us about your space." />
            <Step n="2" title="We install" body="We set up the machine, stock it and get it running." />
            <Step n="3" title="You get paid" body="Receive your fixed or revenue-share payment while we keep it stocked and maintained." />
          </ol>
        </div>
      </section>

      <section className="bg-blue py-16 text-center text-cream">
        <div className="mx-auto max-w-[1040px] px-6">
          <h2 className="text-[clamp(30px,4.2vw,42px)] leading-tight font-bold">Ready to host a RevClaw?</h2>
          <p className="mx-auto mt-3 mb-7 max-w-[32em]">
            Send a host request and we will follow up to see if we can partner.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/host"
              className="rounded-full border-2 border-yellow bg-yellow px-6 py-3.5 font-semibold text-blue-dark no-underline hover:bg-[#ffd24d]"
            >
              Become a host
            </Link>
            <Link
              href="/newsletter"
              className="rounded-full border-2 border-cream px-6 py-3.5 font-semibold text-cream no-underline hover:bg-cream hover:text-blue-dark"
            >
              Subscribe to our newsletter
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Benefit({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[18px] border-2 border-blue bg-cream p-7">
      <h3 className="mb-2 text-[23px] font-semibold">{title}</h3>
      <p>{body}</p>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <li>
      <div className="mb-3.5 grid h-11 w-11 place-items-center rounded-full bg-blue font-bold text-cream">{n}</div>
      <h3 className="mb-1.5 text-[21px] font-semibold">{title}</h3>
      <p>{body}</p>
    </li>
  );
}

function MachineArt() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <svg viewBox="0 0 260 420" role="img" aria-label="Illustration of a blue claw machine" className="h-auto w-full">
        <rect x="30" y="10" width="200" height="400" rx="22" fill="#2f4f91" />
        <rect x="48" y="60" width="164" height="210" rx="10" fill="#f6edd3" />
        <rect x="48" y="60" width="164" height="210" rx="10" fill="#a9b9e0" opacity=".35" />
        <rect x="60" y="24" width="140" height="26" rx="8" fill="#a9b9e0" />
        <path d="M130 60v70" stroke="#2f4f91" strokeWidth="4" />
        <path d="M112 130q18-14 36 0" fill="none" stroke="#2f4f91" strokeWidth="5" strokeLinecap="round" />
        <path d="M112 130l-8 22M148 130l8 22M130 130v26" stroke="#2f4f91" strokeWidth="5" strokeLinecap="round" />
        <g fill="#f2c230">
          <circle cx="82" cy="244" r="17" />
          <circle cx="118" cy="248" r="15" />
          <circle cx="152" cy="242" r="18" />
          <circle cx="188" cy="248" r="15" />
          <circle cx="100" cy="222" r="14" />
          <circle cx="170" cy="220" r="14" />
        </g>
        <rect x="48" y="290" width="164" height="60" rx="10" fill="#22396b" />
        <circle cx="90" cy="320" r="13" fill="#f2c230" />
        <rect x="130" y="312" width="66" height="16" rx="8" fill="#a9b9e0" />
        <rect x="88" y="366" width="84" height="30" rx="6" fill="#22396b" />
      </svg>
    </div>
  );
}
