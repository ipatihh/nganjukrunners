"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * /katalog/status?order=<kode>&result=…: kode pesanan cukup untuk membuka status di
 * kembar.in, jadi tidak boleh ikut tercatat di analitik. Parameter lain (utm_*) tetap.
 */
function tanpaKodePesanan<T extends { url: string }>(event: T): T {
  const url = new URL(event.url, window.location.origin);
  if (!url.searchParams.has("order") && !url.searchParams.has("result")) return event;
  url.searchParams.delete("order");
  url.searchParams.delete("result");
  return { ...event, url: url.toString() };
}

export default function Analitik() {
  return (
    <>
      <Analytics beforeSend={tanpaKodePesanan} />
      <SpeedInsights beforeSend={tanpaKodePesanan} />
    </>
  );
}
