"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import QRCode from "qrcode";

function subscribe() {
  return () => {};
}

function getOrigin() {
  return window.location.origin;
}

function getServerOrigin() {
  return "";
}

export function QrCard() {
  const origin = useSyncExternalStore(subscribe, getOrigin, getServerOrigin);
  const scanUrl = origin ? `${origin}/scan` : "";
  const [svg, setSvg] = useState("");

  useEffect(() => {
    if (!scanUrl) return;
    let cancelled = false;
    void QRCode.toString(scanUrl, {
      type: "svg",
      margin: 1,
      color: { dark: "#22396b", light: "#f6edd3" },
    }).then((markup) => {
      if (!cancelled) setSvg(markup);
    });
    return () => {
      cancelled = true;
    };
  }, [scanUrl]);

  return (
    <section className="mx-auto grid max-w-[720px] gap-6 px-6 py-12 text-center">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Machine QR code</h1>
        <p className="mx-auto mt-4 max-w-[34em] text-lg">
          Print this code and place it on the machine. A scan opens the page with both choices: need help, or want a machine in your space.
        </p>
      </div>
      <div className="mx-auto w-full max-w-[360px] rounded-[18px] border-2 border-blue bg-cream p-6">
        {svg ? (
          <div
            className="mx-auto aspect-square w-full [&_svg]:h-full [&_svg]:w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <p className="py-16">Preparing the printable code…</p>
        )}
        <p className="mt-4 text-lg font-bold">Need help? Want a machine in your space?</p>
        {scanUrl ? <p className="mt-2 break-all text-sm">{scanUrl}</p> : null}
      </div>
    </section>
  );
}
