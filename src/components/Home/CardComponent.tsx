import Image from "next/image";

const tickerItems = [
  "420 GSM FLEECE",
  "SUPIMA T-SHIRTS",
  "TAILORED OVERSHIRTS",
  "TRY THE LOOK",
  "COASTAL POLOS",
  "HEAVYWEIGHT LAYERS",
];

const moods = [
  {
    name: "HEAVYWEIGHT HOODIES",
    price: "₹1,499",
    image: "/images/pick1.png",
    position: "object-top",
  },
  {
    name: "GRAPHIC & CORE TEES",
    price: "₹499",
    image: "/images/pick2.png",
    position: "object-top",
  },
  {
    name: "TWILL OVERSHIRTS",
    price: "₹1,299",
    image: "/images/pick3.png",
    position: "object-top",
  },
  {
    name: "COASTAL KNIT POLOS",
    price: "₹999",
    image: "/images/pick4.png",
    position: "object-[58%_top]",
  },
  {
    name: "EVENING DRESS EDIT",
    price: "₹1,999",
    image: "/images/pick5.png",
    position: "object-center",
  },
  {
    name: "WEEKEND STREETWEAR",
    price: "₹1,899",
    image: "/images/pick6.png",
    position: "object-top",
  },
];

export default function CardComponent() {
  return (
    <section className="bg-white">
      {/* Top Announcement Marquee */}
      <div className="marquee bg-[#141414] py-3 text-[#D8B98C]">
        <div className="marquee-track flex min-w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center"
              aria-hidden={copy === 1}
            >
              {tickerItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-4 px-6 text-[10px] font-semibold tracking-[0.14em] sm:px-9 sm:text-[11px]"
                >
                  <span className="h-1 w-1 rounded-full bg-[#D8B98C]" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-4 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-8 lg:px-12">
        {/* Promo Strip */}
        <a
          href="#collection-title"
          className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#e6e4de] bg-[#f6f5f2] px-5 py-4 transition-colors hover:bg-[#efede8] sm:px-7 sm:py-5"
        >
          <span>
            <span className="block text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#454545] sm:text-[11px]">
              Bestsellers · Hoodies &amp; Tees
            </span>
            <span
              style={{ fontFamily: "var(--font-oswald), Impact, sans-serif" }}
              className="mt-1 block text-[26px] font-bold uppercase leading-none tracking-[-0.01em] text-[#9b2226] sm:text-[32px]"
            >
              Up to 30% off
            </span>
          </span>
          <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#141414] sm:text-[11.5px]">
            Shop Daily Rotation
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5">
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </span>
        </a>

        {/* Two Editorial Promo Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 md:grid-cols-2 md:gap-5">
          {/* Left Card: Polos for Every Occasion */}
          <a
            href="#collection-title"
            className="group relative flex min-h-[210px] items-center overflow-hidden rounded-[10px] bg-[#f8f8f6] sm:min-h-[245px] lg:min-h-[270px]"
          >
            <div className="absolute inset-y-0 right-0 w-[62%] overflow-hidden">
              <Image
                src="/images/pick4.png"
                alt="Coastal knit polo shirts"
                fill
                sizes="(max-width: 768px) 62vw, 32vw"
                className="object-cover object-[center_14%] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <span className="absolute inset-0 bg-gradient-to-r from-[#f8f8f6] via-[#f8f8f6]/95 via-[40%] to-transparent" />
            <span className="relative z-10 max-w-[300px] px-6 sm:px-8">
              <span
                style={{ fontFamily: "var(--font-oswald), Impact, sans-serif" }}
                className="block text-[28px] font-bold uppercase leading-[1.04] tracking-[-0.01em] text-[#111111] sm:text-[35px]"
              >
                Polos for every
                <br />
                occasion
              </span>
              <span className="mt-2.5 block text-[13px] font-normal text-[#454545] sm:text-[13.5px]">
                ₹999 Onwards
              </span>
            </span>
          </a>

          {/* Right Card: Heavy Hoodie Edit */}
          <a
            href="#collection-title"
            className="group relative flex min-h-[210px] items-center overflow-hidden rounded-[10px] bg-[#f0f0ed] sm:min-h-[245px] lg:min-h-[270px]"
          >
            <Image
              src="/images/pick1.png"
              alt="Heavyweight forest green fleece hoodie"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-[#f2f2ef]/90 via-[#ecece8]/68 to-[#e3e4e0]/72" />
            <span className="relative z-10 px-6 sm:px-8">
              <span
                style={{ fontFamily: "var(--font-oswald), Impact, sans-serif" }}
                className="block text-[28px] font-bold uppercase leading-[1.04] tracking-[-0.01em] text-[#124534] sm:text-[35px]"
              >
                Heavy hoodie edit
              </span>
              <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.05em] text-[#3c3f3d] sm:text-[12px]">
                Sizes 36 – 44 · 420 GSM Fleece
              </span>
            </span>
          </a>
        </div>

        {/* Six Moods. Modern Menswear */}
        <div className="mt-12 sm:mt-14 lg:mt-16">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#777777]">
                The J4 Archive
              </p>
              <h2
                style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                className="mt-1.5 text-[24px] font-bold leading-tight tracking-[-0.025em] text-[#111111] sm:text-[30px] lg:text-[34px]"
              >
                Six Moods.{" "}
                <span className="bg-gradient-to-r from-[#9e4722] via-[#b85d24] to-[#cb732b] bg-clip-text text-transparent">
                  Modern Menswear
                </span>
              </h2>
            </div>

            <p className="text-[12.5px] text-[#555555] sm:text-[13.5px] md:pb-1">
              Cut for comfort, built for everyday rotation.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 sm:gap-x-4 lg:mt-8 lg:grid-cols-6 lg:gap-x-5">
            {moods.map((mood) => (
              <a
                href="#collection-title"
                key={mood.name}
                className="group min-w-0 text-center"
              >
                <span className="relative block aspect-[3/3.55] w-full overflow-hidden rounded-t-full bg-[var(--mood-bg-arch)]">
                  <Image
                    src={mood.image}
                    alt={mood.name}
                    fill
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 15vw"
                    className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${mood.position}`}
                  />
                </span>
                <span className="mt-3 block text-[10.5px] font-bold uppercase leading-snug tracking-[0.04em] text-[#141414] sm:text-[11px]">
                  {mood.name}
                </span>
                <span className="mt-0.5 block text-[11px] font-normal text-[#666666] sm:text-[11.5px]">
                  From {mood.price}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
