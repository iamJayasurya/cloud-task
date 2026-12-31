'use client';

import React, { useEffect, useRef, useState } from "react";

export interface ReelItem {
  id: string;
  label: string;
  duration: string;
  durationSeconds?: number;
  category: string;
  title: string;
  location: string;
  thumbnailUrl: string;
  videoUrl?: string;
  accentProgress?: number;
}

export interface FitInMotionProps {
  heading?: string;
  reels: ReelItem[];
  initialIndex?: number;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  className?: string;
}

function getOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  let diff = (index - activeIndex) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function parseDuration(duration: string): number {
  const parts = duration.split(":").map(Number);
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return Math.max(1, parts[0] * 60 + parts[1]);
  }
  return 22;
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export const FitInMotion: React.FC<FitInMotionProps> = ({
  heading = "Fit, in motion.",
  reels,
  initialIndex = 2,
  autoPlay = false,
  autoPlayInterval = 4500,
  className = "",
}) => {
  const startIndex = reels.length > 0 ? Math.min(Math.max(initialIndex, 0), reels.length - 1) : 0;
  const [activeIndex, setActiveIndex] = useState(startIndex);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [isHovered, setIsHovered] = useState(false);
  const [popupIndex, setPopupIndex] = useState<number | null>(null);
  const [slideProgress, setSlideProgress] = useState(0);


  const [modalPlaying, setModalPlaying] = useState(true);
  const [modalMuted, setModalMuted] = useState(false);
  const [modalProgress, setModalProgress] = useState(0);
  const [modalTime, setModalTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);


  const swipeStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const showPrev = () => {
    setActiveIndex((prev) => (prev - 1 + reels.length) % reels.length);
    setSlideProgress(0);
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % reels.length);
    setSlideProgress(0);
  };

  useEffect(() => {
    if (!isAutoPlaying || isHovered || popupIndex !== null || reels.length <= 1) return;

    const timer = window.setInterval(() => {
      setSlideProgress((prev) => {
        const next = prev + (100 / autoPlayInterval) * 100;
        if (next >= 100) {
          setActiveIndex((idx) => (idx + 1) % reels.length);
          return 0;
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, popupIndex, reels.length, autoPlayInterval]);


  const openModal = (index: number) => {
    setPopupIndex(index);
    setModalProgress(0);
    setModalTime(0);
    setModalPlaying(true);
  };

  const changeModalIndex = (nextIndex: number) => {
    setPopupIndex(nextIndex);
    setActiveIndex(nextIndex);
    setSlideProgress(0);
    setModalProgress(0);
    setModalTime(0);
    setModalPlaying(true);
  };


  useEffect(() => {
    if (popupIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopupIndex(null);
      if (e.key === "ArrowLeft") {
        setPopupIndex((prev) => {
          if (prev === null) return null;
          const next = (prev - 1 + reels.length) % reels.length;
          setActiveIndex(next);
          setModalProgress(0);
          setModalTime(0);
          setModalPlaying(true);
          return next;
        });
      }
      if (e.key === "ArrowRight") {
        setPopupIndex((prev) => {
          if (prev === null) return null;
          const next = (prev + 1) % reels.length;
          setActiveIndex(next);
          setModalProgress(0);
          setModalTime(0);
          setModalPlaying(true);
          return next;
        });
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [popupIndex, reels.length]);


  useEffect(() => {
    if (popupIndex === null || !videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch(() => {});
  }, [popupIndex]);


  useEffect(() => {
    if (popupIndex === null || !modalPlaying) return;
    const currentReel = reels[popupIndex];
    if (!currentReel || currentReel.videoUrl) return;

    const totalSec = currentReel.durationSeconds ?? parseDuration(currentReel.duration);
    const timer = window.setInterval(() => {
      setModalTime((prev) => {
        const next = prev + 0.1;
        if (next >= totalSec) {
          setModalProgress(0);
          return 0;
        }
        setModalProgress((next / totalSec) * 100);
        return next;
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [popupIndex, modalPlaying, reels]);

  if (reels.length === 0) return null;

  const activeModalReel = popupIndex !== null ? reels[popupIndex] : null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const diff = e.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (Math.abs(diff) > 45) {
      didSwipe.current = true;
      if (diff < 0) showNext();
      else showPrev();
    }
  };

  const handleCardClick = (index: number, offset: number) => {
    if (didSwipe.current) {
      didSwipe.current = false;
      return;
    }

    if (offset === 0) {
      openModal(index);
    } else {
      setActiveIndex(index);
      setSlideProgress(0);
    }
  };

  const toggleModalPlay = () => {
    if (activeModalReel?.videoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setModalPlaying(true);
      } else {
        videoRef.current.pause();
        setModalPlaying(false);
      }
      return;
    }
    setModalPlaying((prev) => !prev);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!activeModalReel) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const totalSec = activeModalReel.durationSeconds ?? parseDuration(activeModalReel.duration);

    setModalProgress(ratio * 100);
    setModalTime(ratio * totalSec);

    if (videoRef.current && Number.isFinite(videoRef.current.duration)) {
      videoRef.current.currentTime = ratio * videoRef.current.duration;
    }
  };

  return (
    <section
      className={`scroll-mt-24 w-full bg-[var(--fit-bg)] py-8 sm:py-10 lg:py-12 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-6 xl:px-12">
        {/* Header Row */}
        <div className="mb-8 flex items-center justify-between gap-4 sm:mb-10 lg:mb-12">
          <h2
            style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
            className="text-[24px] font-bold leading-tight tracking-[-0.025em] text-[var(--fit-heading)] sm:text-[30px] lg:text-[34px]"
          >
            {heading}
          </h2>

          {/* Top-right circular navigation buttons */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous reel"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--fit-control-border)] bg-white text-[var(--fit-control-icon)] transition hover:border-[#a9a59e] hover:bg-[#fafaf8] sm:h-[40px] sm:w-[40px]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
              aria-pressed={isAutoPlaying}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--fit-control-border)] bg-white text-[var(--fit-control-icon)] transition hover:border-[#a9a59e] hover:bg-[#fafaf8] sm:h-[40px] sm:w-[40px]"
            >
              {isAutoPlaying ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M8 5.5l11 6.5-11 6.5V5.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                  <rect x="7" y="5" width="3.2" height="14" rx="1.2" />
                  <rect x="13.8" y="5" width="3.2" height="14" rx="1.2" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next reel"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--fit-control-border)] bg-white text-[var(--fit-control-icon)] transition hover:border-[#a9a59e] hover:bg-[#fafaf8] sm:h-[40px] sm:w-[40px]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Coverflow Stage */}
        <div
          className="relative mx-auto flex h-[390px] w-full select-none items-center justify-center overflow-x-clip overflow-y-visible sm:h-[445px] md:h-[465px] lg:h-[440px] xl:h-[545px]"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeStartX.current = null;
          }}
        >
          {reels.map((reel, index) => {
            const offset = getOffset(index, activeIndex, reels.length);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isAccentCard = offset === 2 && reel.accentProgress !== undefined;
            const isVisible = absOffset <= 2;

            const slotClass =
              offset === 0
                ? "translate-x-0 z-30 h-[370px] w-[228px] sm:h-[420px] sm:w-[258px] md:h-[442px] md:w-[272px] lg:h-[416px] lg:w-[254px] xl:h-[522px] xl:w-[318px]"
                : offset === -1
                ? "z-20 -translate-x-[128px] sm:-translate-x-[195px] md:-translate-x-[215px] lg:-translate-x-[204px] xl:-translate-x-[260px] h-[312px] w-[192px] sm:h-[365px] sm:w-[225px] md:h-[382px] md:w-[238px] lg:h-[362px] lg:w-[222px] xl:h-[452px] xl:w-[280px] -translate-y-[6px]"
                : offset === 1
                ? "z-20 translate-x-[128px] sm:translate-x-[190px] md:translate-x-[205px] lg:translate-x-[198px] xl:translate-x-[262px] h-[304px] w-[188px] sm:h-[350px] sm:w-[218px] md:h-[368px] md:w-[230px] lg:h-[346px] lg:w-[216px] xl:h-[430px] xl:w-[272px] -translate-y-[4px]"
                : offset === -2
                ? "z-10 hidden lg:block -translate-x-[370px] xl:-translate-x-[522px] h-[304px] w-[192px] xl:h-[382px] xl:w-[250px] translate-y-[4px]"
                : offset === 2
                ? "z-10 hidden lg:block translate-x-[380px] xl:translate-x-[526px] h-[276px] w-[170px] xl:h-[348px] xl:w-[214px] -translate-y-[2px]"
                : "pointer-events-none opacity-0 z-0 h-[300px] w-[190px]";

            const progressValue =
              isActive && isAutoPlaying
                ? slideProgress
                : isAccentCard
                ? reel.accentProgress ?? 0
                : 0;

            return (
              <div
                key={reel.id}
                role="button"
                tabIndex={isVisible ? 0 : -1}
                aria-label={isActive ? `Play ${reel.label}: ${reel.title}` : `Select ${reel.label}: ${reel.title}`}
                aria-hidden={!isVisible}
                onClick={() => isVisible && handleCardClick(index, offset)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isVisible) handleCardClick(index, offset);
                  }
                }}
                style={{
                  transition:
                    "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), width 500ms cubic-bezier(0.22, 1, 0.36, 1), height 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease, box-shadow 400ms ease",
                }}
                className={`group absolute cursor-pointer overflow-hidden rounded-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] sm:rounded-[17px] ${slotClass} ${
                  isActive
                    ? "bg-[#1a1816] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.34)]"
                    : isAccentCard
                    ? "border-[2.5px] border-[var(--fit-accent-border)] bg-[#4f4842] shadow-[0_18px_38px_-14px_rgba(120,70,30,0.28)]"
                    : offset === -2
                    ? "bg-[#e8e8e6] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.12)]"
                    : "bg-[#d8d7d5] shadow-[0_16px_36px_-14px_rgba(0,0,0,0.18)]"
                }`}
              >
                {/* Reel Portrait Image */}
                <img
                  src={reel.thumbnailUrl}
                  alt={reel.title}
                  draggable={false}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                    isActive
                      ? "object-center"
                      : offset === -2
                      ? "object-top opacity-65"
                      : offset === -1
                      ? "object-top opacity-90"
                      : offset === 1
                      ? "object-top opacity-88"
                      : isAccentCard
                      ? "object-top opacity-55"
                      : "object-top opacity-75"
                  }`}
                />

                {/* Soft frosted veil matching each card position in reference */}
                {offset === -2 && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f3f3f1]/55 via-[#ecece9]/35 to-[#6d6f6d]/48" />
                )}
                {offset === -1 && (
                  <div className="pointer-events-none absolute inset-0 bg-[#dadad8]/18" />
                )}
                {offset === 1 && (
                  <div className="pointer-events-none absolute inset-0 bg-[#d8d6d2]/20" />
                )}
                {isAccentCard && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#5c5856]/38 via-[#665b53]/42 to-[#9a5c28]/58" />
                )}

                {/* Top gradient scrim */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b ${
                    isActive
                      ? "h-20 from-black/60 via-black/22 to-transparent"
                      : offset === -2 || isAccentCard
                      ? "h-16 from-black/14 to-transparent"
                      : "h-16 from-black/32 to-transparent"
                  }`}
                />

                {/* Bottom gradient scrim for legible white text */}
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 ${
                    isActive
                      ? "h-44 bg-gradient-to-t from-[#0d0b09]/88 via-[#14100c]/40 to-transparent"
                      : offset === -2
                      ? "h-32 bg-gradient-to-t from-[#5f615f]/68 via-[#7d7f7d]/25 to-transparent"
                      : isAccentCard
                      ? "h-32 bg-gradient-to-t from-[#3d3026]/75 via-[#584231]/32 to-transparent"
                      : "h-36 bg-gradient-to-t from-[#2a2928]/72 via-[#2a2928]/25 to-transparent"
                  }`}
                />

                {/* Top metadata: Reel label and duration */}
                {!isAccentCard && (
                  <div
                    className={`absolute inset-x-0 top-0 flex items-center justify-between px-3.5 pt-3 font-medium tracking-[0.01em] text-white/95 ${
                      isActive ? "text-[11px]" : "text-[10px]"
                    }`}
                  >
                    <span className={offset === -2 ? "text-white/90" : "text-white/95"}>
                      {reel.label}
                    </span>
                    <span className="tabular-nums text-white/85">{reel.duration}</span>
                  </div>
                )}

                {/* Centered Play Button (active card only) */}
                {isActive && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white text-[#141414] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-105 sm:h-[54px] sm:w-[54px]">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-5 w-5">
                        <path d="M7.5 5.2a1 1 0 0 1 1.52-.85l10.2 6.8a1 1 0 0 1 0 1.7l-10.2 6.8A1 1 0 0 1 7.5 18.8V5.2z" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Bottom Card Text */}
                <div
                  className={`absolute inset-x-0 bottom-0 text-left text-white ${
                    isActive ? "px-4 pb-4" : isAccentCard ? "px-3 pb-3" : "px-3.5 pb-3.5"
                  }`}
                >
                  <p
                    className={`font-semibold uppercase leading-none ${
                      isActive
                        ? "text-[9.5px] tracking-[0.07em] text-[var(--fit-category-active)]"
                        : isAccentCard
                        ? "text-[8.5px] tracking-[0.08em] text-[#e7a967]"
                        : offset === -2
                        ? "text-[8.5px] tracking-[0.06em] text-white/90"
                        : "text-[9px] tracking-[0.07em] text-[var(--fit-category-muted)]"
                    }`}
                  >
                    {reel.category}
                  </p>

                  <h3
                    style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                    className={`mt-1 truncate font-semibold leading-snug text-white ${
                      isActive
                        ? "text-[14px] sm:text-[15px]"
                        : offset === -2 || isAccentCard
                        ? "text-[11px] sm:text-[11.5px]"
                        : "text-[12.5px] sm:text-[13.5px]"
                    }`}
                  >
                    {reel.title}
                  </h3>

                  <p
                    className={`mt-0.5 truncate ${
                      isActive
                        ? "text-[10.5px] text-white/80"
                        : "text-[9.5px] text-white/80"
                    }`}
                  >
                    {reel.location}
                  </p>

                  {/* Progress bar on far-right accent card or while autoplaying active card */}
                  {(isAccentCard || (isActive && isAutoPlaying)) && (
                    <div className="mt-2.5 h-[4px] w-full overflow-hidden rounded-full bg-white/30">
                      <div
                        className="h-full rounded-full bg-[var(--fit-progress-fill)] transition-[width] duration-100"
                        style={{ width: `${progressValue}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile dot navigation */}
        <div className="mt-3 flex items-center justify-center gap-1.5 sm:hidden">
          {reels.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setSlideProgress(0);
              }}
              aria-label={`Go to ${reel.label}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIndex ? "w-6 bg-[#141414]" : "w-1.5 bg-[#d4d2ce]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal when clicking the active center card */}
      {activeModalReel && popupIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalReel.label}: ${activeModalReel.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setPopupIndex(null)}
        >
          <button
            type="button"
            onClick={() => setPopupIndex(null)}
            aria-label="Close reel viewer"
            className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-white hover:text-[#141414] sm:right-6 sm:top-6"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {reels.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  changeModalIndex((popupIndex - 1 + reels.length) % reels.length);
                }}
                aria-label="Previous reel"
                className="absolute left-4 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-white hover:text-[#141414] sm:flex md:left-8"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  changeModalIndex((popupIndex + 1) % reels.length);
                }}
                aria-label="Next reel"
                className="absolute right-4 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-white hover:text-[#141414] sm:flex md:right-8"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex aspect-[9/16] max-h-[88vh] w-full max-w-[390px] flex-col overflow-hidden rounded-[20px] bg-[#111] shadow-2xl ring-1 ring-white/15"
          >
            <div className="relative h-full w-full cursor-pointer" onClick={toggleModalPlay}>
              {activeModalReel.videoUrl ? (
                <video
                  ref={videoRef}
                  src={activeModalReel.videoUrl}
                  poster={activeModalReel.thumbnailUrl}
                  autoPlay
                  loop
                  muted={modalMuted}
                  playsInline
                  onTimeUpdate={(e) => {
                    const video = e.currentTarget;
                    if (video.duration > 0) {
                      setModalTime(video.currentTime);
                      setModalProgress((video.currentTime / video.duration) * 100);
                    }
                  }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={activeModalReel.thumbnailUrl}
                  alt={activeModalReel.title}
                  className={`h-full w-full object-cover transition-transform duration-[4000ms] ease-out ${
                    modalPlaying ? "scale-105" : "scale-100"
                  }`}
                />
              )}

              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4 text-xs font-medium text-white/95">
                <span>{activeModalReel.label}</span>
                <span className="tabular-nums text-white/85">
                  {formatTime(modalTime)} / {activeModalReel.duration}
                </span>
              </div>

              {!modalPlaying && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#141414] shadow-xl">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-6 w-6">
                      <path d="M7.5 5.2a1 1 0 0 1 1.52-.85l10.2 6.8a1 1 0 0 1 0 1.7l-10.2 6.8A1 1 0 0 1 7.5 18.8V5.2z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-3 text-white">
              <div className="mb-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--fit-category-active)]">
                    {activeModalReel.category}
                  </p>
                  <h3
                    style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
                    className="mt-0.5 truncate text-base font-semibold leading-snug"
                  >
                    {activeModalReel.title}
                  </h3>
                  <p className="truncate text-xs text-white/75">{activeModalReel.location}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleModalPlay}
                    aria-label={modalPlaying ? "Pause reel" : "Play reel"}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#141414]"
                  >
                    {modalPlaying ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                        <rect x="6" y="5" width="4" height="14" rx="1" />
                        <rect x="14" y="5" width="4" height="14" rx="1" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-3.5 w-3.5">
                        <path d="M7.5 5.2a1 1 0 0 1 1.52-.85l10.2 6.8a1 1 0 0 1 0 1.7l-10.2 6.8A1 1 0 0 1 7.5 18.8V5.2z" />
                      </svg>
                    )}
                  </button>

                  {activeModalReel.videoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        if (videoRef.current) videoRef.current.muted = !modalMuted;
                        setModalMuted((prev) => !prev);
                      }}
                      aria-label={modalMuted ? "Unmute" : "Mute"}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#141414]"
                    >
                      {modalMuted ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                          <path d="M11 5L6 9H2v6h4l5 4V5z" />
                          <path d="M23 9l-6 6M17 9l6 6" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                          <path d="M11 5L6 9H2v6h4l5 4V5z" />
                          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                        </svg>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div
                role="slider"
                tabIndex={0}
                aria-label="Reel progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(modalProgress)}
                onClick={handleScrub}
                className="relative h-2 w-full cursor-pointer py-0.5"
              >
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full rounded-full bg-[var(--fit-progress-fill)] transition-[width] duration-100"
                    style={{ width: `${modalProgress}%` }}
                  />
                </div>
              </div>

              {reels.length > 1 && (
                <div className="mt-3 flex items-center justify-between sm:hidden">
                  <button
                    type="button"
                    onClick={() => changeModalIndex((popupIndex - 1 + reels.length) % reels.length)}
                    className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
                  >
                    Prev
                  </button>
                  <span className="text-[11px] tabular-nums text-white/70">
                    {popupIndex + 1} / {reels.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeModalIndex((popupIndex + 1) % reels.length)}
                    className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FitInMotion;
