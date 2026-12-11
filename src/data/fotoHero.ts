import type { FotoHero } from "@/lib/kembarin/fotoHero";

// Foto pilihan dokumentasi HKN Colour Run Fest Nganjuk 2026 (folder "FOTO HKN" panitia),
// disimpan lokal supaya hero tidak bergantung pada izin share Drive pihak lain. Ukuran
// sumber 1600px (docs/UI-UX-GUIDELINES.md §a). Disisipkan bersama foto sorotan dari core
// KEMBAR.IN di HeroSlider; tetap tampil bila core tidak bisa dihubungi.
// `posisi` = object-position: semua foto mendatar 4:3, jadi yang terpotong sisi kiri-kanan.
const HKN = { event: "HKN COLOUR RUN FEST NGANJUK 2026", keterangan: "29 November 2026 · Alun Alun Nganjuk" };

export const fotoHeroLokal: FotoHero[] = [
  {
    ...HKN,
    src: "/assets/img/hero/hkn-colour-crowd.jpg",
    alt: "Ribuan peserta HKN Colour Run Fest berpesta di tengah semburan bubuk warna",
  },
  {
    ...HKN,
    src: "/assets/img/hero/hkn-fakedopp-panggung.jpg",
    alt: "Fakedopp tampil di panggung menghadap lautan peserta HKN Colour Run Fest",
    posisi: "55% 50%",
  },
  {
    ...HKN,
    src: "/assets/img/hero/hkn-gate-start.jpg",
    alt: "Peserta bersiap di bawah gate start HKN Colour Run Fest Nganjuk",
  },
  {
    ...HKN,
    src: "/assets/img/hero/hkn-pesta-colour.jpg",
    alt: "Peserta berjoget bersama saat pesta warna seusai lari",
    posisi: "45% 50%",
  },
  {
    ...HKN,
    src: "/assets/img/hero/hkn-fakedopp-tampil.jpg",
    alt: "Fakedopp menghibur peserta dari atas panggung",
    posisi: "45% 50%",
  },
  {
    ...HKN,
    src: "/assets/img/hero/hkn-garis-start.jpg",
    alt: "Barisan peserta di belakang pita garis start",
  },
];
