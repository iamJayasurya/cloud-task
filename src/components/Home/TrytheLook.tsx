"use client";

import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

type LookItem = {
  id: string;
  role: string;
  name: string;
  price: number;
  size: string;
  image: string;
};

type Look = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  position: string;
  items: LookItem[];
};

const LOOKS: Look[] = [
  {
    id: "courtyard-layer",
    title: "Courtyard Layer",
    subtitle: "Zip hoodie, white crew & relaxed checks",
    image: "/images/pick6.png",
    position: "object-top",
    items: [
      {
        id: "cl-1",
        role: "OUTER LAYER",
        name: "Espresso Heavy Zip Hoodie",
        price: 1899,
        size: "Size 40",
        image: "/images/pick6.png",
      },
      {
        id: "cl-2",
        role: "BASE TEE",
        name: "Navy Trim Ringer T-Shirt",
        price: 699,
        size: "Size 40",
        image: "/images/pick2.png",
      },
      {
        id: "cl-3",
        role: "TROUSER PAIRING",
        name: "Tartan Pleated Smart Trousers",
        price: 1599,
        size: "Size 32",
        image: "/images/pick6.png",
      },
      {
        id: "cl-4",
        role: "FOOTWEAR",
        name: "Low-Top Chalk Leather Sneakers",
        price: 2299,
        size: "Size UK 9",
        image: "/images/pick4.png",
      },
    ],
  },
  {
    id: "party-edit",
    title: "The Party Edit",
    subtitle: "Brown overshirt, fine knit & tailored charcoal",
    image: "/images/pick5.png",
    position: "object-center",
    items: [
      {
        id: "pe-1",
        role: "OUTER LAYER",
        name: "Structured Suede Overshirt",
        price: 2499,
        size: "Size 40",
        image: "/images/pick5.png",
      },
      {
        id: "pe-2",
        role: "BASE KNIT",
        name: "Charcoal Merino Turtleneck",
        price: 1299,
        size: "Size 40",
        image: "/images/pick3.png",
      },
      {
        id: "pe-3",
        role: "TROUSER PAIRING",
        name: "Slate Wool Tailored Trousers",
        price: 1799,
        size: "Size 32",
        image: "/images/pick5.png",
      },
      {
        id: "pe-4",
        role: "FOOTWEAR",
        name: "Espresso Leather Chelsea Boots",
        price: 2899,
        size: "Size UK 9",
        image: "/images/pick5.png",
      },
    ],
  },
  {
    id: "forest-core",
    title: "Studio Fleece",
    subtitle: "420 GSM forest hoodie & everyday rotation",
    image: "/images/pick1.png",
    position: "object-top",
    items: [
      {
        id: "fc-1",
        role: "TOP LAYER",
        name: "Forest Fleece Pullover Hoodie",
        price: 1699,
        size: "Size 40",
        image: "/images/pick1.png",
      },
      {
        id: "fc-2",
        role: "INNER TEE",
        name: "Supima Crew Neck White Tee",
        price: 699,
        size: "Size 40",
        image: "/images/pick2.png",
      },
      {
        id: "fc-3",
        role: "TROUSER PAIRING",
        name: "Jet Black Relaxed Chinos",
        price: 1499,
        size: "Size 32",
        image: "/images/pick6.png",
      },
      {
        id: "fc-4",
        role: "FOOTWEAR",
        name: "Classic Court White Trainers",
        price: 2199,
        size: "Size UK 9",
        image: "/images/pick4.png",
      },
    ],
  },
  {
    id: "coastal-knit",
    title: "Coastal Promenade",
    subtitle: "Mercerised colorblock polo & crisp shorts",
    image: "/images/pick4.png",
    position: "object-[58%_top]",
    items: [
      {
        id: "ck-1",
        role: "POLO KNIT",
        name: "Burgundy Colorblock Knit Polo",
        price: 1299,
        size: "Size 40",
        image: "/images/pick4.png",
      },
      {
        id: "ck-2",
        role: "CARRY LAYER",
        name: "Charcoal Twill Overshirt",
        price: 1499,
        size: "Size 40",
        image: "/images/pick3.png",
      },
      {
        id: "ck-3",
        role: "BOTTOMS",
        name: "Tailored White Linen Shorts",
        price: 1199,
        size: "Size 32",
        image: "/images/pick4.png",
      },
      {
        id: "ck-4",
        role: "FOOTWEAR",
        name: "Low-Top Chalk Leather Sneakers",
        price: 2299,
        size: "Size UK 9",
        image: "/images/pick4.png",
      },
    ],
  },
  {
    id: "twill-utility",
    title: "Twill Utility",
    subtitle: "Brushed dark overshirt & clean core tee",
    image: "/images/pick3.png",
    position: "object-top",
    items: [
      {
        id: "tu-1",
        role: "OUTER LAYER",
        name: "Espresso Twill Utility Overshirt",
        price: 1499,
        size: "Size 40",
        image: "/images/pick3.png",
      },
      {
        id: "tu-2",
        role: "BASE TEE",
        name: "Navy Trim Ringer T-Shirt",
        price: 699,
        size: "Size 40",
        image: "/images/pick2.png",
      },
      {
        id: "tu-3",
        role: "TROUSER PAIRING",
        name: "Slim Charcoal Everyday Pants",
        price: 1599,
        size: "Size 32",
        image: "/images/pick5.png",
      },
      {
        id: "tu-4",
        role: "FOOTWEAR",
        name: "Minimal White Canvas Sneakers",
        price: 1999,
        size: "Size UK 9",
        image: "/images/pick4.png",
      },
    ],
  },
];

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function TrytheLook() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [savedItems, setSavedItems] = useState<Record<string, boolean>>({});
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [fullLookAdded, setFullLookAdded] = useState<Record<string, boolean>>({});
  const [promoApplied, setPromoApplied] = useState(false);

  const activeLook = LOOKS[activeIndex] ?? LOOKS[0];
  const rawTotal = activeLook.items.reduce((sum, item) => sum + item.price, 0);
  const savings = Math.round(rawTotal * 0.1);
  const bundlePrice = rawTotal - savings;

  const toggleSaved = (id: string) => {
    setSavedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAdded = (id: string) => {
    setAddedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddFullLook = () => {
    setFullLookAdded((prev) => ({ ...prev, [activeLook.id]: true }));
    const nextAdded: Record<string, boolean> = { ...addedItems };
    for (const item of activeLook.items) {
      nextAdded[item.id] = true;
    }
    setAddedItems(nextAdded);
  };

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();

  return (
    <section id="try-the-look" className="scroll-mt-28 w-full bg-white py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#777777]">
              Curated Styling
            </p>
            <h2
              style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
              className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.025em] text-[#111111] sm:text-[32px]"
            >
              Try the Look.
            </h2>
          </div>

          <div className="flex items-center gap-3.5 sm:pb-1">
            <p className="text-[12.5px] text-[#777777]">
              {activeIndex + 1} of {LOOKS.length} ·{" "}
              <span className="font-semibold text-[#141414]">
                {activeLook.title}
              </span>
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous look"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e3e2df] bg-white text-[#1a1a1a] transition hover:border-[#141414] hover:bg-[#fafaf8]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next look"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e3e2df] bg-white text-[#1a1a1a] transition hover:border-[#141414] hover:bg-[#fafaf8]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1.28fr_0.86fr]">
          <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[16px] border border-[var(--try-stage-border)] bg-[var(--try-stage-bg)] py-8 sm:min-h-[500px] sm:py-10 lg:min-h-[560px]">
            <div className="my-auto w-full">
              <Swiper
                modules={[Navigation, Keyboard]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.realIndex);
                }}
                loop
                centeredSlides
                grabCursor
                keyboard={{ enabled: true }}
                slidesPerView="auto"
                spaceBetween={-12}
                slideToClickedSlide
                speed={500}
                className="w-full !overflow-visible"
              >
                {LOOKS.map((look, idx) => {
                  const isActive = idx === activeIndex;
                  const dist = Math.min(
                    Math.abs(idx - activeIndex),
                    LOOKS.length - Math.abs(idx - activeIndex)
                  );

                  return (
                    <SwiperSlide
                      key={look.id}
                      className="!w-[235px] sm:!w-[262px] md:!w-[276px] lg:!w-[266px] xl:!w-[280px]"
                    >
                      <div
                        className={`relative aspect-[3/4.1] w-full overflow-hidden rounded-[12px] bg-[#e9e8e5] transition-all duration-500 ease-out ${
                          isActive
                            ? "z-20 scale-100 opacity-100 shadow-[0_20px_42px_-16px_rgba(0,0,0,0.34)]"
                            : dist === 1
                            ? "z-10 scale-[0.82] opacity-45 blur-[2.5px]"
                            : "z-0 scale-[0.72] opacity-25 blur-[4px]"
                        }`}
                      >
                        <img
                          src={look.image}
                          alt={look.title}
                          draggable={false}
                          className={`h-full w-full object-cover ${look.position}`}
                        />

                        <div
                          className={`pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <div
                          className={`pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-4 text-left text-white transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          <p className="text-[14.5px] font-bold leading-snug">
                            {look.title}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-white/85">
                            {look.subtitle}
                          </p>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>

            <p className="mt-5 text-center text-[10px] font-medium uppercase tracking-[0.08em] text-[#666666] sm:text-[10.5px]">
              Drag or use arrows to browse looks
            </p>
          </div>

          <div className="flex w-full flex-col justify-between rounded-[16px] border border-[var(--try-card-border)] bg-white p-5 sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3
                    style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                    className="text-[19px] font-bold leading-snug text-[#141414]"
                  >
                    In this look
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#6e6e6a]">
                    {activeLook.items.length} styled pieces · 10% off full bundle
                  </p>
                </div>
                <p className="shrink-0 pt-0.5 text-[12.5px] font-semibold text-[var(--try-save-green)]">
                  Save {formatINR(savings)}
                </p>
              </div>
              <div className="mt-5 divide-y divide-[#f0efec] border-t border-[#f0efec]">
                {activeLook.items.map((item) => {
                  const isSaved = !!savedItems[item.id];
                  const isAdded = !!addedItems[item.id];

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="h-[58px] w-[52px] shrink-0 overflow-hidden rounded-[8px] bg-[#f3f2ef]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#7a7a76]">
                            {item.role}
                          </p>
                          <p className="mt-0.5 truncate text-[13.5px] font-semibold leading-snug text-[#141414]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-[#666666]">
                            {formatINR(item.price)} ·{" "}
                            <span className="text-[#858580]">{item.size}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleSaved(item.id)}
                          aria-label={isSaved ? `Remove ${item.name} from wishlist` : `Save ${item.name}`}
                          aria-pressed={isSaved}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                            isSaved
                              ? "border-[#8b1e2d]/30 bg-[#8b1e2d]/5 text-[#8b1e2d]"
                              : "border-[#e5e4e1] bg-white text-[#4a4a48] hover:border-[#141414]"
                          }`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill={isSaved ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth={1.7}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3.5 w-3.5"
                          >
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleAdded(item.id)}
                          aria-label={isAdded ? `Remove ${item.name} from bag` : `Add ${item.name} to bag`}
                          aria-pressed={isAdded}
                          className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                            isAdded
                              ? "bg-[#174d3b] text-white"
                              : "bg-[#111111] text-white hover:bg-[#2a2a28]"
                          }`}
                        >
                          {isAdded ? (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2.2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-3.5 w-3.5"
                            >
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              strokeLinecap="round"
                              className="h-3.5 w-3.5"
                            >
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 border-t border-[#f0efec] pt-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] text-[#666666]">
                    Full look bundle (10% off)
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[#999999] line-through">
                    {formatINR(rawTotal)}
                  </p>
                </div>
                <p
                  style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                  className="text-[24px] font-bold leading-none tracking-[-0.02em] text-[#111111]"
                >
                  {formatINR(bundlePrice)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddFullLook}
                className="mt-4 flex h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#111111] px-4 text-[11.5px] font-semibold uppercase tracking-[0.05em] text-white transition hover:bg-[#2a2a28]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M6 7h12l1 13H5L6 7z" />
                  <path d="M9 7a3 3 0 0 1 6 0" />
                </svg>
                {fullLookAdded[activeLook.id]
                  ? "Added full look to bag"
                  : "Add full look to bag"}
              </button>
            </div>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[14px] bg-[var(--try-banner-bg)] text-white md:grid-cols-[1.8fr_0.9fr]">
          <div className="flex flex-col justify-between gap-5 px-6 py-7 sm:flex-row sm:items-center sm:px-8 lg:px-10 lg:py-8">
            <div>
              <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-white/60">
                J4 Club Rewards
              </p>
              <h3
                style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                className="mt-1.5 text-[23px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px] lg:text-[31px]"
              >
                Unlock Savings worth{" "}
                <span className="text-[var(--try-banner-accent)]">₹1,000+</span>
              </h3>
              <p className="mt-1.5 flex items-center gap-2 text-[12px] text-white/70">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 shrink-0 text-[var(--try-banner-accent)]"
                  aria-hidden="true"
                >
                  <rect x="1" y="5" width="15" height="12" rx="1" />
                  <path d="M16 9h4l3 3v5h-7V9z" />
                  <circle cx="5.5" cy="18.5" r="1.5" />
                  <circle cx="18.5" cy="18.5" r="1.5" />
                </svg>
                Free priority delivery on every hoodie, tee &amp; shirt order
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPromoApplied((prev) => !prev)}
              className="h-[42px] w-fit shrink-0 rounded-[6px] bg-[var(--try-banner-btn)] px-6 text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#141414] transition hover:bg-[#f6e2c3]"
            >
              {promoApplied ? "ELITE300 APPLIED" : "APPLY ELITE300"}
            </button>
          </div>

          <div className="flex flex-col items-center justify-center border-t border-white/10 bg-[var(--try-banner-side)] px-6 py-6 text-center md:border-l md:border-t-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
              J4 Elite
            </p>
            <p className="mt-1.5 flex items-baseline justify-center gap-2">
              <span className="text-[13.5px] text-white/45 line-through">₹499</span>
              <span
                style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                className="text-[28px] font-bold leading-none text-white"
              >
                ₹249
              </span>
            </p>
            <p className="mt-2 text-[11px] text-white/55">
              ₹300 off orders above ₹1,999 · Code: ELITE300
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
