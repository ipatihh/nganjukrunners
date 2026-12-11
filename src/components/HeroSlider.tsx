"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import type { FotoHero } from "@/lib/kembarin/fotoHero";
import { fotoHeroLokal } from "@/data/fotoHero";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";


// Urutan: dua foto pilihan lokal, lalu satu sorotan dari core KEMBAR.IN, berulang — supaya
// sorotan event lain tetap terlihat di awal slider. Sisa foto menyusul di belakang.
function gabungFoto(lokal: FotoHero[], core: FotoHero[]): FotoHero[] {
  const hasil: FotoHero[] = [];
  const sisaCore = [...core];
  lokal.forEach((foto, i) => {
    hasil.push(foto);
    if (i % 2 === 1 && sisaCore.length) hasil.push(sisaCore.shift()!);
  });
  return [...hasil, ...sisaCore];
}

// Crop bawaan: titik fokus 22% dari atas supaya foto tegak (sorotan core sering potret 9:16)
// tidak kehilangan wajah. Foto mendatar hanya terpotong kiri-kanan, diatur lewat `posisi`.
const POSISI_BAWAAN = "50% 22%";

export default function HeroSlider({ fotoCore = [] }: { fotoCore?: FotoHero[] }) {
  const slides = gabungFoto(fotoHeroLokal, fotoCore);

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Wire our own buttons into Swiper's navigation before it initialises.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const bindNavigation = (swiper: any) => {
    const nav = swiper?.params?.navigation;
    if (nav && typeof nav !== "boolean") {
      nav.prevEl = prevRef.current;
      nav.nextEl = nextRef.current;
    }
  };

  return (
    <section
      id="hero"
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-canvas text-neutral-900 border-b border-neutral-100"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Left Text Grid */}
        <div className="w-full lg:w-1/2 text-left order-2 lg:order-1 flex flex-col justify-center">
          <span className="text-sky-500 font-extrabold text-[10px] tracking-[0.2em] uppercase mb-4">
            Komunitas Lari &amp; Race Management Nganjuk
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-6 italic tracking-tight uppercase">
            Kota Angin <br />
            <span className="text-neutral-500 font-normal">Berlari</span> <br />
            Bersama.
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 mb-8 max-w-md leading-relaxed">
            Ribuan langkah, satu garis start. Nganjuk Runners menghidupkan jalanan Kota Angin — dari latihan
            bareng tiap pekan sampai menggelar event lari di Nganjuk.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/registrasi"
              className="inline-block bg-sky-500 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-xl transition-all hover:bg-sky-600 active:scale-95 text-center"
            >
              Gabung Sekarang
            </Link>
            <Link
              href="/anggota"
              className="inline-block border border-neutral-200 text-neutral-900 px-8 py-4 rounded-2xl font-bold text-sm transition-all hover:bg-neutral-50 hover:border-neutral-300 active:scale-95 text-center"
            >
              Lihat Anggota
            </Link>
          </div>
        </div>

        {/* Right Slider */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <div className="group relative w-full h-[300px] sm:h-[450px] rounded-[2rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.05)] border border-neutral-100 bg-neutral-50">
            {slides.length === 0 ? (
              // Core tidak bisa dihubungi atau belum ada foto sorotan: panel merek, bukan foto usang.
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-500 to-sky-700 px-8 text-center text-white">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/80">Nganjuk Runners</p>
                <p className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase italic leading-tight">Kota Angin Berlari</p>
              </div>
            ) : (
            <>
            <Swiper
              // rewind, bukan loop: loop Swiper butuh banyak slide, sedangkan sorotan bisa hanya 1–2.
              rewind={true}
              grabCursor={true}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              allowTouchMove={slides.length > 1}
              autoplay={
                slides.length < 2 || reduceMotion
                  ? false
                  : { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }
              }
              pagination={{
                clickable: true,
                bulletClass: "swiper-pagination-bullet !bg-neutral-300 !opacity-50",
                bulletActiveClass:
                  "swiper-pagination-bullet-active !bg-sky-500 !opacity-100 !w-6 !rounded-md transition-all duration-300",
              }}
              navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
              onBeforeInit={bindNavigation}
              modules={[Autoplay, EffectFade, Pagination, Navigation]}
              className="w-full h-full hero-swiper"
            >
              {slides.map((img, index) => (
                <SwiperSlide key={index} className="w-full h-full relative">
                  {/* Foto lokal lewat optimizer Next. Foto core (lh3) unoptimized: host luar
                      bisa lambat dan membuat optimizer 500 — ukurannya sudah dibatasi lewat
                      URL (=w1400, lib/kembarin/fotoHero). docs/UI-UX-GUIDELINES.md. */}
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    unoptimized={!img.src.startsWith("/")}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover w-full h-full select-none"
                    style={{ objectPosition: img.posisi ?? POSISI_BAWAAN }}
                    priority={index === 0}
                  />
                  {img.event && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 pb-10 pt-16 text-white">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/80">
                        Event Nganjuk Runners
                      </p>
                      <p className="mt-1 text-base sm:text-lg font-extrabold uppercase italic leading-tight">
                        {img.event}
                      </p>
                      {img.keterangan && <p className="mt-1 text-xs text-white/85">{img.keterangan}</p>}
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Prev / Next — visible on hover (desktop) and always on touch. */}
            <button
              ref={prevRef}
              type="button"
              aria-label="Foto sebelumnya"
              hidden={slides.length < 2}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-neutral-900 shadow-md transition-all hover:bg-white active:scale-90 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              ref={nextRef}
              type="button"
              aria-label="Foto berikutnya"
              hidden={slides.length < 2}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-neutral-900 shadow-md transition-all hover:bg-white active:scale-90 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
