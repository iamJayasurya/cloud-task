"use client";

import { useEffect, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import Button from "../common/Buttons";

const slides = [
  {
    subtitle: "New Season Drop",
    titleFirst: "WINTER",
    titleSecond: "READY",
    description: "Heavyweight 420 GSM fleece hoodies & everyday layers.",
    image: "/images/banner1.webp",
    label: "₹699 ONWARDS",
    btn1: { text: "Shop Hoodies", link: "#collection-title" },
    btn2: { text: "Try the Look", link: "#try-the-look" },
  },
  {
    subtitle: "New Season Drop",
    titleFirst: "WINTER",
    titleSecond: "READY 2",
    description: "Heavyweight 420 GSM fleece hoodies & everyday layers.",
    image: "/images/banner1.webp",
    label: "₹699 ONWARDS",
    btn1: { text: "Shop Hoodies", link: "#collection-title" },
    btn2: { text: "Try the Look", link: "#try-the-look" },
  },
  {
    subtitle: "New Season Drop",
    titleFirst: "WINTER",
    titleSecond: "READY 3",
    description: "Heavyweight 420 GSM fleece hoodies & everyday layers.",
    image: "/images/banner1.webp",
    label: "₹699 ONWARDS",
    btn1: { text: "Shop Hoodies", link: "#collection-title" },
    btn2: { text: "Try the Look", link: "#try-the-look" },
  },
];

export default function HeroSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <section className="w-full bg-white">
      <div className="relative mx-auto w-full max-w-[1320px] px-0 sm:px-6 lg:px-12">
        <div className="relative overflow-hidden">
          <Swiper
            modules={[Autoplay, Pagination, Navigation, EffectFade]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            effect="fade"
            loop
            autoplay={
              prefersReducedMotion
                ? false
                : {
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            pagination={{ clickable: true }}
            className="heroSwiper"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="relative flex min-h-[370px] items-center overflow-hidden sm:min-h-[440px] lg:min-h-[490px] xl:min-h-[520px]">
                  <img
                    src={slide.image}
                    alt={`${slide.titleFirst} ${slide.titleSecond}`}
                    className="absolute inset-0 h-full w-full object-cover object-[center_10%]"
                  />

                  {/* Subtle gradient overlay so left typography reads crisply */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/68 via-black/42 to-black/15 sm:from-black/48 sm:via-black/18 sm:to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-black/10" />

                  {/* Content */}
                  <div className="relative z-10 w-full px-6 pb-10 pt-8 sm:px-12 lg:px-14">
                    <div className="max-w-[440px]">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.1em] text-white/90 sm:text-[12px]">
                        {slide.subtitle}
                      </span>

                      <h1 className="mt-2.5 font-[var(--font-oswald)] text-[clamp(40px,5.6vw,64px)] font-bold italic uppercase leading-[0.98] tracking-[-0.02em]">
                        <span className="text-white sm:text-[#181818]">{slide.titleFirst}</span>{" "}
                        <span className="text-white/80 sm:text-[#3f3f3d]/85">{slide.titleSecond}</span>
                      </h1>

                      <p className="mt-3.5 max-w-[300px] text-[13.5px] leading-relaxed text-white/90 sm:text-[14.5px]">
                        {slide.description}
                      </p>

                      <p className="mt-4 inline-flex items-center rounded-[5px] bg-[#1a1a1a]/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-white sm:text-[11.5px]">
                        {slide.label}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                        <Button
                          link={slide.btn1.link}
                          type="type2"
                          text={slide.btn1.text}
                          className="!h-[42px] !rounded-[6px] !bg-[#111111] !px-6 !py-0 !text-[11.5px] !font-semibold uppercase tracking-[0.04em] hover:!bg-[#2a2a28]"
                          icon={
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={1.8}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            >
                              <path d="M5 12h14m-6-6l6 6-6 6" />
                            </svg>
                          }
                        />
                        <Button
                          link={slide.btn2.link}
                          type="type3"
                          text={slide.btn2.text}
                          className="!h-[42px] !rounded-[6px] !border-white !bg-white !px-6 !py-0 !text-[11.5px] !font-semibold uppercase tracking-[0.04em] !text-[#141414] hover:!border-[#141414] hover:!bg-[#141414] hover:!text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Right-side floating white circular Next arrow matching reference */}
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next hero slide"
            className="absolute right-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#141414] shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition hover:scale-105 sm:right-6 sm:h-10 sm:w-10"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
