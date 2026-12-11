// Foto hero beranda dari core KEMBAR.IN: "Foto sorotan galeri" (`gallery_featured_urls`)
// yang dipilih panitia di Edit Detail tiap event. Semua event yang dikelola di KEMBAR.IN
// adalah event keluarga Nganjuk Runners, jadi sorotan semua event publik ikut tampil.
// Foto baru cukup diunggah di dashboard — tanpa coding di repo ini.
// Kontrak: GET {core}/api/public/events (event_config hanya berisi key publik).

import { isRecord, urlCore } from "./proxyCore";

export interface FotoHero {
  src: string;
  alt: string;
  /** Nama event, tampil sebagai keterangan foto. */
  event: string;
  /** "29 November 2026 · Alun Alun Nganjuk"; kosong bila data tidak ada. */
  keterangan: string;
  /** object-position untuk crop; kosong = bawaan HeroSlider. */
  posisi?: string;
}

const FETCH_TIMEOUT_MS = 6000;
// Foto sorotan cukup jarang berubah; 5 menit menjaga beranda tetap statis dan ringan.
const REVALIDATE_DETIK = 300;
const LEBAR_FOTO = 1400;

/** Hanya URL lh3 (CDN Google) yang diterima — itu bentuk simpanan sorotan di core. */
function urlFoto(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const url = raw.trim();
  if (!/^https:\/\/lh3\.googleusercontent\.com\//i.test(url)) return null;
  // Minta ukuran tampilan, bukan file master (`=wN`, sama dengan galeri core).
  return `${url.split("=")[0]}=w${LEBAR_FOTO}`;
}

function tanggal(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const hari = raw.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(hari)) return "";
  return new Intl.DateTimeFormat("id-ID", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${hari}T12:00:00Z`),
  );
}

/** Murni, supaya mudah diuji: respons `/api/public/events` → daftar foto hero. */
export function bacaFotoHero(json: unknown): FotoHero[] {
  if (!isRecord(json) || json.success !== true || !Array.isArray(json.data)) return [];
  const hasil: FotoHero[] = [];
  const terlihat = new Set<string>();
  for (const ev of json.data) {
    if (!isRecord(ev) || !isRecord(ev.event_config)) continue;
    const urls = ev.event_config.gallery_featured_urls;
    if (!Array.isArray(urls)) continue;
    const nama = typeof ev.nama_resmi === "string" ? ev.nama_resmi.trim() : "";
    if (!nama) continue;
    const lokasi = typeof ev.location === "string" ? ev.location.trim() : "";
    const keterangan = [tanggal(ev.event_date), lokasi].filter(Boolean).join(" · ");
    for (const raw of urls) {
      const src = urlFoto(raw);
      if (!src || terlihat.has(src)) continue;
      terlihat.add(src);
      hasil.push({ src, alt: `Pelari di ${nama}`, event: nama, keterangan });
    }
  }
  return hasil;
}

/** Gagal mengambil = [] — hero memakai foto komunitas bawaan. */
export async function getFotoHero(): Promise<FotoHero[]> {
  try {
    const res = await fetch(urlCore("events"), {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: REVALIDATE_DETIK },
    });
    if (!res.ok) return [];
    return bacaFotoHero(await res.json());
  } catch (err) {
    const alasan = err instanceof Error ? err.name : "unknown";
    console.error(JSON.stringify({ src: "foto-hero", event: "core_fetch_failed", error: alasan }));
    return [];
  }
}
