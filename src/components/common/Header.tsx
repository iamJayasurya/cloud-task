"use client";

import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { name: "Hoodies", href: "#collection-title" },
  { name: "T-Shirts", href: "#collection-title" },
  { name: "Shirts", href: "#collection-title" },
  { name: "Polos", href: "#collection-title" },
  { name: "Jackets", href: "#collection-title" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const iconStyle =
    "flex h-9 w-9 items-center justify-center rounded-full text-[#202020] transition hover:bg-[#f4f3f0] hover:text-[#141414]";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#ecebe8] bg-white">
      <div className="bg-[#0f0f0f] py-2.5 text-[11px] text-white/80 sm:text-[11.5px]">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-5 sm:gap-8 lg:gap-20">
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d98734"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              >
                <path d="M10 17h6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1" />
                <path d="M16 9h3.5l2.5 3v4a1 1 0 0 1-1 1h-1" />
                <circle cx="7" cy="17" r="2.2" />
                <circle cx="17" cy="17" r="2.2" />
              </svg>
              <span className="whitespace-nowrap">Free Shipping above ₹999</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d98734"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ml-1 hidden h-3.5 w-3.5 shrink-0 sm:block"
                aria-hidden="true"
              >
                <path d="M9 4.45C9.9 4.18 10.9 4 12 4a8 8 0 1 1-7.48 5.2" />
                <path d="M4 4v5h5" />
              </svg>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d98734"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              >
                <rect x="3" y="8" width="18" height="4" rx="1" />
                <path d="M12 8v13" />
                <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
              </svg>
              <span className="whitespace-nowrap">Online Gift Card</span>
            </div>
          </div>

          <div className="flex items-center gap-5 sm:gap-6">
            <a
              href="/"
              className="flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              >
                <circle cx="12" cy="10" r="2.8" />
                <path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z" />
              </svg>
              Store Locator
            </a>
            <a
              href=""
              className="hidden whitespace-nowrap transition-colors hover:text-white sm:block"
            >
              Help
            </a>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex h-[64px] w-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:h-[70px] sm:px-8 lg:px-12">
        <div className="flex min-w-0 flex-1 items-center gap-4 lg:gap-5">
          <Link
            href="/"
            className="w-[54px] shrink-0 sm:w-[60px]"
            aria-label="J4 Men's home"
          >
            <img
              src="/logo.png"
              alt="J4 Men's Collection"
              className="h-auto w-full object-contain"
            />
          </Link>

          <label className="relative hidden min-w-0 flex-1 max-w-[420px] md:block">
            <Search
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
              strokeWidth={1.8}
            />
            <input
              type="search"
              placeholder="Search hoodies, t-shirts, overshirts, polos..."
              aria-label="Search hoodies, t-shirts, overshirts, polos..."
              className="h-[38px] w-full rounded-[7px] border border-transparent bg-[#f4f3f0] pl-10 pr-3 text-[13px] text-[#171717] outline-none transition placeholder:text-[#7a7a78] focus:border-[#d4d2cd] focus:bg-white"
            />
          </label>

          <ul className="hidden items-center gap-5 xl:flex 2xl:gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="whitespace-nowrap py-2 text-[13.5px] font-medium text-[#202020] transition-colors hover:text-[#a95d32]"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <a
            href=""
            aria-label="Sign in"
            className="inline-flex h-[38px] items-center justify-center gap-2 rounded-[6px] bg-[#d97d30] px-4 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-white transition hover:bg-[#c56e25] sm:px-5"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="3.2" />
              <path d="M5 19a7 7 0 0 1 14 0" />
            </svg>
            <span className="hidden sm:inline">Sign In</span>
          </a>

          <a href="/" className={iconStyle} aria-label="Wishlist">
            <Heart aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </a>

          <a href="/" className={iconStyle} aria-label="Shopping bag">
            <ShoppingBag aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`${iconStyle} xl:hidden`}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-[#e8e7e4] bg-white shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-300 xl:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 border-b-0 opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 py-4 sm:px-8">
          <label className="relative mb-3 block md:hidden">
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
            />
            <input
              type="search"
              placeholder="Search menswear"
              aria-label="Search menswear"
              className="h-10 w-full rounded-[7px] border border-[#e8e7e4] bg-[#fafaf8] pl-9 pr-3 text-[13px] outline-none transition focus:border-[#a95d32]"
            />
          </label>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2.5 text-[13px] font-medium text-[#202020] transition-colors hover:text-[#a95d32]"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
