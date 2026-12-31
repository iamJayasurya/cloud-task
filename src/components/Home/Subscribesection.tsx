import Button from "../common/Buttons";

export default function Subscribesection() {
  return (
    <div className="w-full bg-[var(--footer-top-bg)]">
      <div className="mx-auto w-full max-w-[1320px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-[52px]">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
       
          <div>
            <h2
              style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
              className="text-[20px] font-bold leading-snug tracking-[-0.02em] text-[var(--footer-heading)] sm:text-[22px]"
            >
              Subscribe to our awesome emails.
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--footer-text)] sm:text-[14px]">
              Get early access to new hoodie drops, graphic tee releases &amp; member pricing.
            </p>

            <form className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <input
                type="email"
                placeholder="Please enter an email address"
                aria-label="Email address"
                className="h-[46px] w-full rounded-[6px] bg-[var(--footer-input-bg)] px-4 text-[13.5px] text-[var(--footer-heading)] outline-none transition placeholder:text-[#7a7a7a] focus:ring-1 focus:ring-[#141414] sm:max-w-[375px]"
              />
              <button
                type="submit"
                className="h-[46px] shrink-0 rounded-[6px] bg-[var(--footer-btn-dark)] px-7 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-white transition hover:bg-[#2a2a2a]"
              >
                Subscribe
              </button>
            </form>
          </div>
          <div className="md:justify-self-start">
            <h2
              style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
              className="text-[20px] font-bold leading-snug tracking-[-0.02em] text-[var(--footer-heading)] sm:text-[22px]"
            >
              Shop in person or online.
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--footer-text)] sm:text-[14px]">
              Visit any flagship studio for complimentary fit checks and alterations.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button
                link="/store"
                type="type2"
                text="Find Nearest Store"
                className="!h-[40px] !rounded-[6px] !bg-[var(--footer-btn-dark)] !px-5 !py-0 !text-[12.5px] !font-medium normal-case tracking-normal hover:!bg-[#2a2a2a]"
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
                link="/store"
                type="type3"
                text="Browse the Rail"
                className="!h-[40px] !rounded-[6px] !border-[var(--footer-btn-border)] !bg-white !px-5 !py-0 !text-[12.5px] !font-medium !text-[var(--footer-heading)] !normal-case tracking-normal hover:!border-[#141414] hover:!bg-[#141414] hover:!text-white"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
