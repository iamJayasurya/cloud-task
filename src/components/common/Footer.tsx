import Subscribesection from "../Home/Subscribesection";

const footerColumns = [
  {
    title: "Hoodies",
    links: ["Pullover Fleece", "Heavy Zip Hoodies", "Half-Zip Sweatshirts", "Oversized Fits"],
  },
  {
    title: "T-Shirts",
    links: ["Supima Crew Necks", "Ringer Tees", "Heavyweight Core", "Relaxed Drop Shoulder"],
  },
  {
    title: "Shirts & Polos",
    links: ["Twill Overshirts", "Evening Shirts", "Coastal Knit Polos", "Textured Pique"],
  },
  {
    title: "Explore",
    links: ["Try the Look", "Interactive Rack", "Store Locator", "Gift Cards"],
  },
  {
    title: "Help",
    links: ["Shipping & Delivery", "30-Day Returns", "Size Guide (36–44)", "Care Instructions"],
  },
];

export default function Footer() {
  return (
    <footer className="w-full text-[var(--footer-heading)]">
    
      <Subscribesection />

      <div className="w-full border-t border-[var(--footer-border)] bg-[var(--footer-bg)]">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="pt-2 pb-1">
            <img
              src="/logo.png"
              alt="J4 Men's Collection"
              className="h-10 w-auto mix-blend-multiply sm:h-11"
            />
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 pb-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-10 lg:pb-12">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3
                  style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                  className="mb-3.5 text-[13px] font-bold text-[var(--footer-heading)]"
                >
                  {column.title}
                </h3>
                <ul className="space-y-2.5 text-[12.5px] text-[var(--footer-text)]">
                  {column.links.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="transition-colors duration-200 hover:text-[var(--footer-heading)]"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 items-start gap-6 border-y border-[var(--footer-border)] py-7 sm:grid-cols-2 lg:grid-cols-[0.88fr_1.26fr_0.86fr] lg:items-center lg:gap-8 lg:py-8">
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--footer-icon-border)] bg-white text-[var(--footer-heading)]">
                <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" aria-hidden="true">
                  <g fill="currentColor">
                    <path d="M17.62 10.75C17.19 10.75 16.85 10.4 16.85 9.98C16.85 9.61 16.48 8.84 15.86 8.17C15.25 7.52 14.58 7.14 14.02 7.14C13.59 7.14 13.25 6.79 13.25 6.37C13.25 5.95 13.6 5.6 14.02 5.6C15.02 5.6 16.07 6.14 16.99 7.11C17.85 8.02 18.4 9.15 18.4 9.97C18.4 10.4 18.05 10.75 17.62 10.75Z" />
                    <path d="M21.22 10.75C20.79 10.75 20.45 10.4 20.45 9.98C20.45 6.43 17.56 3.55 14.02 3.55C13.59 3.55 13.25 3.2 13.25 2.78C13.25 2.36 13.59 2 14.01 2C18.41 2 21.99 5.58 21.99 9.98C21.99 10.4 21.64 10.75 21.22 10.75Z" />
                    <path d="M11.79 14.21L8.52 17.48C8.16 17.16 7.81 16.83 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.09 13.57 11.44 13.91 11.79 14.21Z" opacity=".45" />
                    <path d="M21.97 18.33C21.97 18.61 21.92 18.9 21.82 19.18C21.79 19.26 21.76 19.34 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.78 21.87 18.14 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C10.36 19 9.97 18.71 9.6 18.4L12.87 15.13C13.15 15.34 13.4 15.5 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z" />
                  </g>
                </svg>
              </div>
              <div>
                <p className="text-[11.5px] leading-[15px] text-[var(--footer-muted)]">Talk to us</p>
                <a
                  href="tel:+918122873379"
                  className="text-[12.5px] font-semibold leading-[18px] text-[var(--footer-heading)] transition-colors hover:text-[#a95d32]"
                >
                  +91 81228 73379
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--footer-icon-border)] bg-white text-[var(--footer-heading)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[16px] w-[16px]"
                  aria-hidden="true"
                >
                  <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                  <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0z" />
                  <path d="M8.5 21h7" />
                </svg>
              </div>
              <div>
                <p className="text-[11.5px] leading-[15px] text-[var(--footer-muted)]">Location</p>
                <p className="text-[12.5px] font-semibold leading-[18px] text-[var(--footer-heading)]">
                  J4 Men&apos;s collection 27, Ramasamy Street
                  <br />
                  Ramanathapuram Coimbatore - 641045
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--footer-icon-border)] bg-white text-[var(--footer-heading)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[16px] w-[16px]"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3.5 6.5l8.5 6 8.5-6" />
                </svg>
              </div>
              <div>
                <p className="text-[11.5px] leading-[15px] text-[var(--footer-muted)]">Write to us</p>
                <a
                  href="mailto:care@j4men.in"
                  className="text-[12.5px] font-semibold leading-[18px] text-[var(--footer-heading)] transition-colors hover:text-[#a95d32]"
                >
                  care@j4men.in
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-2 py-6 text-[11.5px] text-[var(--footer-muted)] sm:flex-row sm:items-center lg:py-7">
            <p className="lg:pl-[50px]">© 2026 J4 Men Retail Pvt. Ltd.</p>
            <p>
              © 2026 J4 MEN&apos;S COLLECTIONS Developed by{" "}
              <a
                href="#"
                className="font-medium text-[var(--footer-credit-link)] transition-opacity hover:opacity-80"
              >
                Cloud Dreams
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
