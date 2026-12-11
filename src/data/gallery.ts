export interface GalleryImage {
  src: string;
  caption: string;
}

export interface GalleryAlbum {
  id: string;
  cover: string;
  title: string;
  category: string;
  date: string;
  images: GalleryImage[];
}

export const galleryAlbums: GalleryAlbum[] = [
  {
    // Foto dari folder Drive panitia ("FOTO HKN") dan fotografer resmi (galeri hkn2026).
    // Sebagian dipakai bersama hero beranda (assets/img/hero), sisanya di assets/img/hkn.
    id: "album-hkn-2026",
    cover: "/assets/img/hero/hkn-colour-crowd.jpg",
    title: "HKN COLOUR RUN FEST NGANJUK 2026",
    category: "Race Management",
    date: "29 November 2026",
    images: [
      { src: "/assets/img/hero/hkn-garis-start.jpg", caption: "Barisan peserta di belakang pita garis start" },
      { src: "/assets/img/hero/hkn-gate-start.jpg", caption: "Gate start HKN Colour Run Fest di Alun-Alun Nganjuk" },
      { src: "/assets/img/hkn/start-crowd.jpg", caption: "Ribuan peserta memadati area start" },
      { src: "/assets/img/hkn/ibu-anak-berlari.jpg", caption: "Lari bersama keluarga di rute 5K" },
      { src: "/assets/img/hkn/finish-kostum.jpg", caption: "Pelari berkostum menyambut garis finish" },
      { src: "/assets/img/hkn/finish-kostum-tertawa.jpg", caption: "Tawa lepas di garis finish" },
      { src: "/assets/img/hkn/finish-sukacita.jpg", caption: "Sukacita finisher di karpet merah" },
      { src: "/assets/img/hkn/finish-bocah.jpg", caption: "Pelari cilik menuntaskan rute" },
      { src: "/assets/img/hkn/finish-ayah-anak.jpg", caption: "Ayah dan anak masuk finish bersama" },
      { src: "/assets/img/hkn/crew-panitia.jpg", caption: "Crew dan relawan yang menjaga jalur lomba" },
      { src: "/assets/img/hkn/juara-1.jpg", caption: "Penyerahan hadiah Juara 1" },
      { src: "/assets/img/hero/hkn-colour-crowd.jpg", caption: "Pesta warna seusai lari" },
      { src: "/assets/img/hero/hkn-pesta-colour.jpg", caption: "Peserta berjoget di tengah bubuk warna" },
      { src: "/assets/img/hero/hkn-fakedopp-panggung.jpg", caption: "Fakedopp menghibur ribuan peserta" },
      { src: "/assets/img/hkn/foto-bersama-panggung.jpg", caption: "Foto bersama panitia dan crew di panggung utama" },
    ],
  },
  {
    id: "album-adhyaksa",
    cover: "/assets/img/adhyaksa/pahri1.JPG",
    title: "ADHYAKSA NIGHT RUN 2026",
    category: "Kolaborasi",
    date: "5 Agustus 2026",
    images: [
      { src: "/assets/img/adhyaksa/pahri1.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/PLA_1523.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/pahri2.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/PLA_1541.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/PLA_1550.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/PLA_1592.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/PLA_1611.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/PLA_7130.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/PLA_7136.JPG", caption: "ADHYAKSA NIGHT RUN 2026" },
      { src: "/assets/img/adhyaksa/IMG_4342.jpg", caption: "ADHYAKSA NIGHT RUN 2026" },
    ],
  },
  {
    id: "album-luwes",
    cover: "/assets/img/luwes/PLA_1392.JPG",
    title: "LUWES NGANJUK RUN 2026",
    category: "Kolaborasi",
    date: "31 Mei 2026",
    images: [
      { src: "/assets/img/luwes/PLA_1392.JPG", caption: "LUWES NGANJUK RUN 2026" },
      { src: "/assets/img/luwes/IMG_2649.jpg", caption: "LUWES NGANJUK RUN 2026" },
      { src: "/assets/img/luwes/1.jpeg", caption: "LUWES NGANJUK RUN 2026" },
      { src: "/assets/img/luwes/2.jpeg", caption: "LUWES NGANJUK RUN 2026" },
      { src: "/assets/img/luwes/3.jpeg", caption: "LUWES NGANJUK RUN 2026" },
      { src: "/assets/img/luwes/4.jpeg", caption: "LUWES NGANJUK RUN 2026" },
      { src: "/assets/img/luwes/5.jpeg", caption: "LUWES NGANJUK RUN 2026" },
    ],
  },
  {
    id: "album-dwie",
    cover: "/assets/img/dwieshop/IMG_7606.jpg",
    title: "DWIE SHOP FUN RUN 2026",
    category: "Kolaborasi",
    date: "15 Februari 2026",
    images: [
      { src: "/assets/img/dwieshop/IMG_7606.jpg", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_2272.jpg", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_6460.jpg", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_6484.jpeg", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_6492.jpg", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_6511.jpg", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_6861.JPG", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_7510.jpg", caption: "DWIE SHOP FUN RUN 2026" },
      { src: "/assets/img/dwieshop/IMG_7603.jpg", caption: "DWIE SHOP FUN RUN 2026" },
    ],
  },
  {
    id: "album-pocari",
    cover: "/assets/img/pocari/1.JPG",
    title: "POCARI SWEAT VIRTUAL RUN 2025",
    category: "Kolaborasi",
    date: "20 Juli 2025",
    images: [
      { src: "/assets/img/pocari/1.JPG", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
      { src: "/assets/img/pocari/2.jpeg", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
      { src: "/assets/img/pocari/3.jpg", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
      { src: "/assets/img/pocari/4.jpeg", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
      { src: "/assets/img/pocari/5.jpeg", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
      { src: "/assets/img/pocari/6.jpeg", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
      { src: "/assets/img/pocari/7.jpeg", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
      { src: "/assets/img/pocari/8.jpeg", caption: "POCARI SWEAT VIRTUAL RUN 2025" },
    ],
  },
  {
    id: "album-rank",
    cover: "/assets/img/rank/6.jpeg",
    title: "RANK SPORT",
    category: "Kolaborasi",
    date: "25 Mei 2025",
    images: [
      { src: "/assets/img/rank/6.jpeg", caption: "RANK THIS TOWN" },
      { src: "/assets/img/rank/1.jpg", caption: "RANK THIS TOWN" },
      { src: "/assets/img/rank/2.jpg", caption: "RANK THIS TOWN" },
      { src: "/assets/img/rank/3.jpg", caption: "RANK THIS TOWN" },
      { src: "/assets/img/rank/4.jpeg", caption: "RANK THIS TOWN" },
      { src: "/assets/img/rank/5.jpeg", caption: "RANK THIS TOWN" },
      { src: "/assets/img/rank/7.jpeg", caption: "RANK THIS TOWN" },
      { src: "/assets/img/rank/8.jpeg", caption: "RANK THIS TOWN" },
    ],
  },
];
