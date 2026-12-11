import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Kartu pratinjau tautan (Open Graph + Twitter): WhatsApp chat/story, Facebook, X, Telegram.
// Foto pesta warna HKN Colour Run Fest 2026 — foto paling "ramai" dan dikenali dari hero.
// Dibuat saat build dari berkas lokal, tanpa data dari luar.
//
// Tata letak sengaja DI TENGAH: WhatsApp memotong pratinjau kecil menjadi persegi dari
// tengah (x ≈ 285–915 pada kanvas 1200×630), jadi judul harus muat di sana. Tanpa logo:
// nama situs sudah tampil di teks pratinjau.
// NOTE: next/og memakai satori — tanpa `inset` (pakai top/left/width/height), dan setiap <div> dengan lebih dari satu anak WAJIB punya
// `display` eksplisit (flex / none).
export const alt = "Nganjuk Runners — Kota Angin Berlari Bersama. Komunitas & Race Management";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function dataUrl(path: string, mime: string): Promise<string> {
  const buf = await readFile(join(process.cwd(), "public", path));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

// Satori hanya punya font tipis bawaan; judul butuh Inter Black Italic seperti di hero.
const font = (nama: string) => readFile(join(process.cwd(), "assets/fonts", nama));

export default async function OpengraphImage() {
  const [foto, interBlackItalic, interBold] = await Promise.all([
    dataUrl("assets/img/hero/hkn-colour-crowd.jpg", "image/jpeg"),
    font("Inter-BlackItalic.ttf"),
    font("Inter-Bold.ttf"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Inter" }}>
        <img
          src={foto}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover", objectPosition: "50% 40%" }}
        />
        {/* Bayangan supaya teks putih terbaca di atas foto yang ramai warna. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(6,24,52,0.5) 0%, rgba(6,24,52,0.38) 45%, rgba(6,24,52,0.75) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              fontSize: 80,
              fontWeight: 900,
              fontStyle: "italic",
              textTransform: "uppercase",
              lineHeight: 1,
              textShadow: "0 4px 28px rgba(0,0,0,0.6)",
            }}
          >
            <span>Kota Angin</span>
            <span>Berlari</span>
            <span>Bersama.</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              padding: "8px 22px",
              borderRadius: 999,
              background: "rgba(6,24,52,0.45)",
              border: "2px solid rgba(255,255,255,0.45)",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Komunitas &amp; Race Management
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interBlackItalic, weight: 900, style: "italic" },
        { name: "Inter", data: interBold, weight: 700, style: "normal" },
      ],
    },
  );
}
