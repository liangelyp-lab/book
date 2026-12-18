import React, { useRef, useState } from 'react';
import type { AlbumSpread } from '../types/album';

export interface FlipTransition {
  direction: 'next' | 'prev';
  fromSpread: AlbumSpread;
  toSpread: AlbumSpread;
}

interface AlbumSpreadEditorProps {
  spread: AlbumSpread;
  spreadIndex: number;
  totalSpreads: number;
  flipTransition: FlipTransition | null;
  onPrevSpread: () => void;
  onNextSpread: () => void;
}

interface PreviewPhotoProps {
  src: string;
  alt: string;
  className: string;
}

const PreviewPhoto: React.FC<PreviewPhotoProps> = ({ src, alt, className }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-parchment-edge ${className}`}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-parchment-edge to-tape/50 text-on-parchment-muted p-2 text-center">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            photo_library
          </span>
          <span className="font-script text-script-md text-on-parchment">{alt}</span>
        </div>
      )}
    </div>
  );
};

const LeftPagePreview: React.FC<{ spread: AlbumSpread }> = ({ spread }) => (
  <div className="relative w-full h-full bg-parchment text-on-parchment p-2.5 sm:p-gutter-lg lg:p-gutter-xl min-h-[295px] sm:min-h-[430px] lg:min-h-[560px] flex flex-col justify-between gap-2 sm:gap-gutter-md book-spine-shadow-left border-r border-on-parchment-muted/20 select-none">
    {/* Top Row: Tag + Postal Stamp */}
    <div className="flex items-start justify-between gap-1.5 sm:gap-gutter-md">
      <div className="flex flex-col gap-0.5 sm:gap-gutter-xs flex-1 min-w-0">
        <span className="inline-block w-fit max-w-full px-1 sm:px-gutter-sm py-0.5 sm:py-gutter-xs border border-on-parchment-muted/40 font-mono text-[8px] sm:text-[10px] lg:text-mono-sm text-on-parchment-muted uppercase tracking-wider truncate">
          {spread.leftBadge}
        </span>
        <h2 className="font-display text-[22px] leading-tight sm:text-display-lg-mobile lg:text-display-lg text-on-parchment truncate">
          {spread.leftHeading}
        </h2>
      </div>

      {/* Decorative Postal Stamp */}
      <div className="shrink-0 opacity-75 pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 68 68"
          fill="none"
          className="w-9 h-9 sm:w-14 sm:h-14 lg:w-[68px] lg:h-[68px] text-on-parchment-muted"
        >
          <circle
            cx="34"
            cy="34"
            r="26"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <circle cx="34" cy="34" r="19" stroke="currentColor" strokeWidth="1" />
          <path
            d="M12 28H24M10 34H22M12 40H24"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <text x="34" y="37" textAnchor="middle" fontSize="8" fontFamily="serif" fill="currentColor">
            DIC 2026
          </text>
        </svg>
      </div>
    </div>

    {/* Photo Slot 1 (Left Page) */}
    <div className="flex items-end justify-between gap-1.5 sm:gap-gutter-md">
      <div className="relative w-full max-w-[125px] sm:max-w-[200px] lg:max-w-[260px] rotate-[-2deg]">
        <div className="absolute -top-1.5 sm:-top-2.5 left-2 sm:left-4 w-7 sm:w-12 h-2.5 sm:h-4 bg-tape/90 rotate-[-12deg] z-10 shadow-sm pointer-events-none" />
        <div className="absolute -top-1.5 sm:-top-2.5 right-2 sm:right-4 w-7 sm:w-12 h-2.5 sm:h-4 bg-tape/90 rotate-[14deg] z-10 shadow-sm pointer-events-none" />

        <div className="relative bg-light-surface-container-lowest p-1 sm:p-gutter-xs pb-2 sm:pb-gutter-md shadow-md border border-on-parchment-muted/20">
          <PreviewPhoto
            src={spread.slots[0].img}
            alt={spread.slots[0].caption || 'Recuerdo familiar'}
            className="aspect-square"
          />
          <p className="pt-1 sm:pt-gutter-xs font-script text-[13px] leading-tight sm:text-[18px] lg:text-script-md text-on-parchment truncate">
            {spread.slots[0].caption}
          </p>
        </div>
      </div>

      {/* Hand-drawn Christmas Tree Doodle */}
      <div className="shrink-0 opacity-80 pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 86 118"
          fill="none"
          className="w-9 h-12 sm:w-16 sm:h-24 lg:w-[86px] lg:h-[118px] text-on-parchment"
        >
          <path
            d="M43 8L46 16L54 16L48 21L50 29L43 24L36 29L38 21L32 16L40 16L43 8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M43 26L24 50H36L19 72H33L14 96H72L53 72H67L50 50H62L43 26Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect x="37" y="96" width="12" height="14" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </div>
    </div>

    {/* Page Number */}
    <div className="flex items-center justify-start pt-0.5 sm:pt-gutter-xs">
      <span className="font-mono text-[9px] sm:text-mono-sm text-on-parchment-muted tabular-nums">
        {spread.leftNum}
      </span>
    </div>
  </div>
);

const RightPagePreview: React.FC<{ spread: AlbumSpread }> = ({ spread }) => (
  <div className="relative w-full h-full bg-parchment text-on-parchment p-2.5 sm:p-gutter-lg lg:p-gutter-xl min-h-[295px] sm:min-h-[430px] lg:min-h-[560px] flex flex-col justify-between gap-2 sm:gap-gutter-md book-spine-shadow select-none">
    {/* Photo Slot 2 (Top Right Page) */}
    <div className="relative w-full rotate-[1deg]">
      <div className="absolute -top-1.5 sm:-top-2.5 left-3 sm:left-8 w-8 sm:w-14 h-2.5 sm:h-4 bg-tape/90 rotate-[-6deg] z-10 shadow-sm pointer-events-none" />
      <div className="absolute -top-1.5 sm:-top-2.5 right-3 sm:right-8 w-8 sm:w-14 h-2.5 sm:h-4 bg-tape/90 rotate-[8deg] z-10 shadow-sm pointer-events-none" />

      <div className="relative bg-light-surface-container-lowest p-1 sm:p-gutter-xs shadow-md border border-on-parchment-muted/20">
        <PreviewPhoto
          src={spread.slots[1].img}
          alt={spread.slots[1].caption || 'Foto familiar en la cena'}
          className="h-20 sm:h-36 lg:h-48"
        />
      </div>
    </div>

    {/* Torn-Paper Handwritten Note */}
    <div className="bg-parchment-edge/70 torn-paper px-2 sm:px-gutter-lg py-1.5 sm:py-gutter-md shadow-sm">
      <p className="w-full font-script text-[14px] sm:text-[22px] lg:text-script-lg text-on-parchment text-center leading-snug">
        {spread.note}
      </p>
    </div>

    {/* Photo Slot 3 (Bottom Right Page) */}
    <div className="flex items-end justify-between gap-1.5 sm:gap-gutter-md">
      <div className="relative w-full max-w-[115px] sm:max-w-[190px] lg:max-w-[250px] rotate-[-1deg]">
        <div className="absolute -top-1.5 sm:-top-2 left-2.5 sm:left-5 w-7 sm:w-12 h-2 sm:h-3.5 bg-tape/90 rotate-[-10deg] z-10 shadow-sm pointer-events-none" />
        <div className="relative bg-light-surface-container-lowest p-1 sm:p-gutter-xs shadow-md border border-on-parchment-muted/20">
          <PreviewPhoto
            src={spread.slots[2].img}
            alt={spread.slots[2].caption || 'Foto de regalos bajo el árbol'}
            className="h-16 sm:h-28 lg:h-36"
          />
        </div>
      </div>

      <span className="font-mono text-[9px] sm:text-mono-sm text-on-parchment-muted tabular-nums shrink-0">
        {spread.rightNum}
      </span>
    </div>
  </div>
);

export const AlbumSpreadEditor: React.FC<AlbumSpreadEditorProps> = ({
  spread,
  spreadIndex,
  totalSpreads,
  flipTransition,
  onPrevSpread,
  onNextSpread,
}) => {
  const isFlipping = flipTransition !== null;
  const touchStartX = useRef<number | null>(null);

  const baseLeftSpread =
    flipTransition?.direction === 'next'
      ? flipTransition.fromSpread
      : flipTransition?.direction === 'prev'
      ? flipTransition.toSpread
      : spread;

  const baseRightSpread =
    flipTransition?.direction === 'next'
      ? flipTransition.toSpread
      : flipTransition?.direction === 'prev'
      ? flipTransition.fromSpread
      : spread;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || isFlipping) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta < 0 && spreadIndex < totalSpreads - 1) {
      onNextSpread();
    } else if (delta > 0 && spreadIndex > 0) {
      onPrevSpread();
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-gutter-sm sm:px-gutter-md lg:px-gutter-xl py-gutter-md lg:py-gutter-lg">
      {/* Spread Navigation & Horizontal Book Container */}
      <div className="w-full max-w-6xl flex items-center justify-center gap-gutter-sm md:gap-gutter-md">
        {/* Previous Spread (Desktop) */}
        <button
          id="prev-spread-btn"
          type="button"
          onClick={onPrevSpread}
          disabled={spreadIndex === 0 || isFlipping}
          aria-label="Página anterior"
          className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-bright active:scale-95 transition-colors duration-state-change shrink-0 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary"
        >
          <span className="material-symbols-outlined text-[22px]">chevron_left</span>
        </button>

        {/* Open 2-Page Horizontal Album Spread (Preview Reader) */}
        <section
          aria-label="Vista previa del álbum"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="w-full rounded-lg bg-parchment-edge p-1 sm:p-gutter-sm shadow-2xl border border-dark-outline-variant/40"
        >
          <div
            id="album-spread-grid"
            className="relative grid grid-cols-2 rounded-md border border-on-parchment-muted/20 book-perspective"
          >
            {/* Base Left Page (Click to go to previous spread) */}
            <div
              id="left-page"
              onClick={() => {
                if (!isFlipping && spreadIndex > 0) onPrevSpread();
              }}
              role={spreadIndex > 0 ? 'button' : undefined}
              tabIndex={spreadIndex > 0 ? 0 : undefined}
              aria-label={spreadIndex > 0 ? 'Ir a la página anterior' : undefined}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && spreadIndex > 0 && !isFlipping) {
                  e.preventDefault();
                  onPrevSpread();
                }
              }}
              className={`relative rounded-l-md overflow-hidden ${
                spreadIndex > 0 ? 'cursor-pointer' : ''
              } ${
                flipTransition?.direction === 'next'
                  ? 'anim-under-cover'
                  : flipTransition?.direction === 'prev'
                  ? 'anim-under-reveal'
                  : ''
              }`}
            >
              <LeftPagePreview spread={baseLeftSpread} />
            </div>

            {/* Base Right Page (Click to go to next spread) */}
            <div
              id="right-page"
              onClick={() => {
                if (!isFlipping && spreadIndex < totalSpreads - 1) onNextSpread();
              }}
              role={spreadIndex < totalSpreads - 1 ? 'button' : undefined}
              tabIndex={spreadIndex < totalSpreads - 1 ? 0 : undefined}
              aria-label={spreadIndex < totalSpreads - 1 ? 'Pasar a la siguiente página' : undefined}
              onKeyDown={(e) => {
                if (
                  (e.key === 'Enter' || e.key === ' ') &&
                  spreadIndex < totalSpreads - 1 &&
                  !isFlipping
                ) {
                  e.preventDefault();
                  onNextSpread();
                }
              }}
              className={`relative rounded-r-md overflow-hidden ${
                spreadIndex < totalSpreads - 1 ? 'cursor-pointer' : ''
              } ${
                flipTransition?.direction === 'next'
                  ? 'anim-under-reveal'
                  : flipTransition?.direction === 'prev'
                  ? 'anim-under-cover'
                  : ''
              }`}
            >
              <RightPagePreview spread={baseRightSpread} />
            </div>

            {/* Central Binding Crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 bg-gradient-to-r from-transparent via-on-parchment/15 to-transparent z-10"
            />

            {/* Realistic Rounded Paper-Curl 3D Turning Leaf (Forward) */}
            {flipTransition?.direction === 'next' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-1/2 z-20 page-flip-leaf anim-leaf-next"
              >
                {/* Front Face: Outgoing Right Page */}
                <div className="absolute inset-0 page-flip-face overflow-hidden">
                  <RightPagePreview spread={flipTransition.fromSpread} />
                  {/* Curved cylindrical paper highlight & fold shadow */}
                  <div
                    className="absolute inset-0 anim-curl-wave"
                    style={{
                      background:
                        'linear-gradient(105deg, rgba(44,29,17,0.18) 0%, rgba(255,250,240,0.42) 32%, rgba(44,29,17,0.06) 58%, rgba(44,29,17,0.24) 100%)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-on-parchment/25 via-transparent to-transparent anim-page-shade" />
                </div>

                {/* Back Face: Incoming Left Page */}
                <div className="absolute inset-0 page-flip-face page-flip-face-back-next overflow-hidden">
                  <LeftPagePreview spread={flipTransition.toSpread} />
                  <div
                    className="absolute inset-0 anim-curl-wave"
                    style={{
                      background:
                        'linear-gradient(75deg, rgba(44,29,17,0.22) 0%, rgba(255,250,240,0.38) 38%, rgba(44,29,17,0.08) 70%, rgba(44,29,17,0.18) 100%)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-on-parchment/20 via-transparent to-transparent anim-page-shade" />
                </div>
              </div>
            )}

            {/* Realistic Rounded Paper-Curl 3D Turning Leaf (Backward) */}
            {flipTransition?.direction === 'prev' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20 page-flip-leaf anim-leaf-prev"
              >
                {/* Front Face: Outgoing Left Page */}
                <div className="absolute inset-0 page-flip-face overflow-hidden">
                  <LeftPagePreview spread={flipTransition.fromSpread} />
                  <div
                    className="absolute inset-0 anim-curl-wave"
                    style={{
                      background:
                        'linear-gradient(75deg, rgba(44,29,17,0.24) 0%, rgba(255,250,240,0.42) 68%, rgba(44,29,17,0.18) 100%)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-on-parchment/25 via-transparent to-transparent anim-page-shade" />
                </div>

                {/* Back Face: Incoming Right Page */}
                <div className="absolute inset-0 page-flip-face page-flip-face-back-prev overflow-hidden">
                  <RightPagePreview spread={flipTransition.toSpread} />
                  <div
                    className="absolute inset-0 anim-curl-wave"
                    style={{
                      background:
                        'linear-gradient(105deg, rgba(44,29,17,0.18) 0%, rgba(255,250,240,0.38) 62%, rgba(44,29,17,0.22) 100%)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-on-parchment/20 via-transparent to-transparent anim-page-shade" />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Next Spread (Desktop) */}
        <button
          id="next-spread-btn"
          type="button"
          onClick={onNextSpread}
          disabled={spreadIndex === totalSpreads - 1 || isFlipping}
          aria-label="Página siguiente"
          className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-bright active:scale-95 transition-colors duration-state-change shrink-0 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary"
        >
          <span className="material-symbols-outlined text-[22px]">chevron_right</span>
        </button>
      </div>

      {/* Mobile Spread Arrows */}
      <div className="flex md:hidden items-center justify-center gap-gutter-md mt-gutter-sm">
        <button
          type="button"
          onClick={onPrevSpread}
          disabled={spreadIndex === 0 || isFlipping}
          aria-label="Página anterior"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant disabled:opacity-30 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          <span className="font-label text-label-sm">Anterior</span>
        </button>
        <button
          type="button"
          onClick={onNextSpread}
          disabled={spreadIndex === totalSpreads - 1 || isFlipping}
          aria-label="Página siguiente"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant disabled:opacity-30 cursor-pointer"
        >
          <span className="font-label text-label-sm">Siguiente</span>
          <span className="material-symbols-outlined text-[18px]">chevron_right</span>
        </button>
      </div>
    </main>
  );
};
