'use client'
import { useEffect, useRef, useState } from "react";

export interface DropItem {
  id: string;
  name: [string, string];
  fabric: string;
  price: number;
  bgColor: string;
  imageUrl: string;
  archColor?: string;
  isCutout?: boolean;
  sizes?: string[];
  description?: string;
}

interface PickADropProps {
  eyebrow?: string;
  title?: string;
  hint?: string;
  drops: DropItem[];
  onAddToBag?: (item: DropItem, size: string) => void;
  onToggleWishlist?: (id: string, saved: boolean) => void;
}

const DEFAULT_SIZES = ["S", "M", "L", "XL"];
const DESKTOP_ANGLES = [
  "lg:-rotate-[4deg] lg:translate-y-3",
  "lg:-rotate-[1.5deg] lg:translate-y-0",
  "lg:rotate-[1.5deg] lg:translate-y-0",
  "lg:rotate-[4deg] lg:translate-y-3",
];

export default function PickADrop({
  eyebrow = "SIGNATURE COLORWAYS",
  title = "Pick a Drop",
  hint = "Tilt a card, press it, or tap + to add straight to bag.",
  drops,
  onAddToBag,
  onToggleWishlist,
}: PickADropProps) {
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const [addedId, setAddedId] = useState<string | null>(null);
  const [selected, setSelected] = useState<DropItem | null>(null);
  const [size, setSize] = useState("M");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  function openDrop(item: DropItem) {
    const opts = item.sizes ?? DEFAULT_SIZES;
    setSize(opts.includes("M") ? "M" : opts[0]);
    setSelected(item);
  }

  function toggleLike(id: string) {
    setWishlist((prev) => {
      const next = !prev[id];
      onToggleWishlist?.(id, next);
      return { ...prev, [id]: next };
    });
  }

  function addItem(item: DropItem, pickedSize?: string) {
    const finalSize = pickedSize ?? item.sizes?.[0] ?? "M";
    onAddToBag?.(item, finalSize);
    setAddedId(item.id);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAddedId(null), 1200);
  }

  return (
    <section id="pick-a-drop" className="w-full bg-white py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="mb-6 flex flex-col gap-2 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777]">
              {eyebrow}
            </p>
            <h2   style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
              className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              {title}
            </h2>
          </div>
          <p className="text-[11px] text-[#777] sm:text-xs">{hint}</p>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 pt-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:flex lg:items-start lg:justify-center lg:gap-4 lg:pb-12 lg:pt-6">
          {drops.map((item, idx) => {
            const liked = !!wishlist[item.id];
            const justAdded = addedId === item.id;

            return (
              <div
                key={item.id}
                className={`w-[78vw] max-w-[310px] shrink-0 snap-center transition-all duration-[350ms] ease-out sm:w-auto lg:w-[23%] lg:max-w-[300px] lg:hover:z-20 lg:hover:-translate-y-1.5 lg:hover:rotate-0 ${DESKTOP_ANGLES[idx % DESKTOP_ANGLES.length]}`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openDrop(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openDrop(item);
                    }
                  }}
                  onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width - 0.5;
                    const y = (e.clientY - r.top) / r.height - 0.5;
                    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg) scale(1.03)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "";
                  }}
                  style={{ backgroundColor: item.bgColor }}
                  className="group relative flex aspect-[3/3.85] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[10px] p-3.5 shadow-[0_8px_22px_-12px_rgba(0,0,0,0.28)] transition-[transform,box-shadow] duration-[350ms] ease-out hover:shadow-[0_8px_25px_rgba(0,0,0,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A95D32] focus-visible:ring-offset-2 sm:p-4"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(item.id);
                    }}
                    aria-label={liked ? `Remove ${item.name.join(" ")} from wishlist` : `Save ${item.name.join(" ")}`}
                    className={`absolute right-3.5 top-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105 active:scale-95 ${
                      liked ? "text-rose-600" : "text-neutral-900"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill={liked ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>

                  <div className="pointer-events-none relative z-10 mt-3 pr-2 text-center">
                    <h3 className="font-[var(--font-oswald)] text-[36px] font-bold uppercase leading-[0.88] tracking-[-0.035em] text-white/95 sm:text-[42px] lg:text-[clamp(30px,3vw,42px)]">
                      <span className="block">{item.name[0]}</span>
                      <span className="block">{item.name[1]}</span>
                    </h3>
                  </div>

                  <div className="relative z-20 mx-auto -mt-5 w-[92%] flex-1">
                    <div
                      style={{ backgroundColor: item.archColor ?? "#ecebe6" }}
                      className="absolute inset-x-0 bottom-0 h-[88%] rounded-t-full"
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 ${
                        item.isCutout
                          ? "h-full overflow-visible"
                          : "h-[88%] overflow-hidden rounded-t-full"
                      }`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name.join(" ")}
                        draggable={false}
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="relative z-30 mt-3 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-medium text-white/80 sm:text-[11px]">
                        {item.fabric}
                      </p>
                      <p className="mt-0.5 text-[15px] font-bold leading-none text-white tabular-nums sm:text-base">
                        {formatINR(item.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addItem(item);
                      }}
                      aria-label={`Add ${item.name.join(" ")} to bag`}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition active:scale-90 sm:h-10 sm:w-10 ${
                        justAdded ? "bg-emerald-500" : "bg-neutral-950 hover:bg-neutral-800"
                      }`}
                    >
                      {justAdded ? (
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.name.join(" ")}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[calc(100dvh-16px)] w-full max-w-[760px] overflow-y-auto rounded-t-[12px] bg-white shadow-xl sm:grid-cols-2 sm:rounded-[12px]"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#141414] shadow-sm transition hover:bg-[#F4F3F0]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div
              style={{ backgroundColor: selected.bgColor }}
              className="relative flex min-h-[260px] items-end justify-center overflow-hidden px-6 pt-8 sm:min-h-[420px]"
            >
              <div
                style={{ backgroundColor: selected.archColor ?? "#ecebe6" }}
                className="absolute bottom-0 h-[78%] w-[78%] rounded-t-full"
              />
              <img
                src={selected.imageUrl}
                alt={selected.name.join(" ")}
                className={`relative z-10 h-[86%] w-[78%] object-cover object-top ${
                  selected.isCutout ? "" : "rounded-t-full"
                }`}
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777]">
                  {selected.fabric}
                </p>
                <h3 className="mt-1.5 font-[var(--font-oswald)] text-2xl font-bold uppercase tracking-[-0.02em] text-[#141414]">
                  {selected.name.join(" ")}
                </h3>
                <p className="mt-2 text-xl font-bold text-[#141414] tabular-nums">
                  {formatINR(selected.price)}
                </p>
                {selected.description && (
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {selected.description}
                  </p>
                )}

                <div className="mt-6">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#777]">
                    Select size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(selected.sizes ?? DEFAULT_SIZES).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`h-10 min-w-[46px] rounded-full border px-3 text-sm font-medium transition ${
                          size === s
                            ? "border-[#141414] bg-[#141414] text-white"
                            : "border-[#E8E7E4] bg-white text-[#454545] hover:border-[#A95D32]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => addItem(selected, size)}
                  className={`h-12 flex-1 rounded-full text-sm font-semibold text-white transition active:scale-[0.98] ${
                    addedId === selected.id
                      ? "bg-emerald-600"
                      : "bg-[#141414] hover:bg-[#A95D32]"
                  }`}
                >
                  {addedId === selected.id
                    ? `Added (${size})`
                    : `Add to Bag — ${formatINR(selected.price)}`}
                </button>
                <button
                  type="button"
                  onClick={() => toggleLike(selected.id)}
                  aria-label={wishlist[selected.id] ? "Remove from wishlist" : "Save to wishlist"}
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition ${
                    wishlist[selected.id]
                      ? "border-rose-200 bg-rose-50 text-rose-600"
                      : "border-neutral-200 text-neutral-800 hover:border-neutral-400"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill={wishlist[selected.id] ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}