import React from 'react';
import { formatSeconds } from '../utils/audioPlayer';

interface StudioHeaderProps {
  isPlaying: boolean;
  currentTimeSec: number;
  durationSec: number;
  onTogglePlay: () => void;
  onSeek: (ratio: number) => void;
  onOpenShareModal: () => void;
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  isPlaying,
  currentTimeSec,
  durationSec,
  onTogglePlay,
  onSeek,
  onOpenShareModal,
}) => {
  const progressPct =
    durationSec > 0 ? Math.min(100, Math.max(0, (currentTimeSec / durationSec) * 100)) : 0;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(Math.min(1, Math.max(0, ratio)));
  };

  return (
    <header className="sticky top-0 z-30 bg-dark-surface-container-lowest/95 backdrop-blur-sm border-b border-dark-outline-variant px-gutter-sm sm:px-gutter-md lg:px-gutter-lg py-gutter-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-gutter-sm">
        {/* Locked Music Play Control: Otra Navidad - Buga */}
        <div className="flex items-center gap-gutter-sm bg-dark-surface-container border border-dark-outline-variant rounded-full pl-1.5 pr-3 sm:px-gutter-sm py-1 sm:py-gutter-xs min-w-0">
          <button
            id="music-play-btn"
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar Otra Navidad - Buga' : 'Reproducir Otra Navidad - Buga'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-secondary text-dark-on-secondary hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary"
          >
            <span
              id="music-play-icon"
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-[14px] text-dark-secondary shrink-0"
                aria-hidden="true"
              >
                music_note
              </span>
              <span
                id="current-track-name"
                className="font-label text-label-sm text-dark-on-surface truncate"
              >
                Otra Navidad - Buga
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-gutter-sm">
              <div
                role="progressbar"
                aria-label="Progreso de la canción"
                aria-valuenow={Math.round(progressPct)}
                aria-valuemin={0}
                aria-valuemax={100}
                onClick={handleProgressClick}
                className="w-24 sm:w-28 h-1.5 rounded-full bg-dark-surface-container-highest overflow-hidden cursor-pointer"
              >
                <div
                  id="music-progress-bar"
                  style={{ width: `${progressPct}%` }}
                  className="h-full bg-dark-secondary rounded-full transition-[width] duration-state-change"
                />
              </div>
              <span
                id="music-timer"
                className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums whitespace-nowrap shrink-0"
              >
                {formatSeconds(currentTimeSec)} / {formatSeconds(durationSec)}
              </span>
            </div>
          </div>
        </div>

        {/* Primary Share & Publish CTA */}
        <button
          id="open-share-modal-btn"
          type="button"
          onClick={onOpenShareModal}
          className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-md sm:px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary font-label text-label-sm sm:text-label-lg hover:bg-light-primary active:scale-95 transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-[16px] sm:text-[18px]" aria-hidden="true">
            send
          </span>
          <span>Enviar o publicar</span>
        </button>
      </div>
    </header>
  );
};
