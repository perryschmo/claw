import { Suspense } from "react";
import { headers } from "next/headers";
import { connection } from "next/server";
import QRCode from "qrcode";
import { SiteShell } from "@/components/site-shell";

export default function QrPage() {
  return (
    <SiteShell>
      <Suspense fallback={<QrFallback />}>
        <QrCard />
      </Suspense>
    </SiteShell>
  );
}

function QrFallback() {
  return (
    <section className="mx-auto max-w-[720px] px-6 py-12 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Machine QR code</h1>
      <p className="mt-4 text-lg">Preparing the printable code…</p>
    </section>
  );
}

async function QrCard() {
  await connection();
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost";
  const proto = headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  const scanUrl = `${proto}://${host}/scan`;
  const svg = await QRCode.toString(scanUrl, {
    type: "svg",
    margin: 1,
    color: { dark: "#22396b", light: "#f6edd3" },
  });

  return (
      <section className="mx-auto grid max-w-[720px] gap-6 px-6 py-12 text-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Machine QR code</h1>
          <p className="mx-auto mt-4 max-w-[34em] text-lg">
            Print this code and place it on the machine. A scan opens the page with both choices: need help, or want a machine in your space.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[18px] border-2 border-blue bg-cream p-6">
          <div
            className="mx-auto aspect-square w-full [&_svg]:h-full [&_svg]:w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
          <p className="mt-4 text-lg font-bold">Need help? Want a machine in your space?</p>
          <p className="mt-2 break-all text-sm">{scanUrl}</p>
        </div>
      </section>
  );
}
