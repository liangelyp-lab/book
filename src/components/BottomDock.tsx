import React from 'react';
import type { AlbumSpread } from '../types/album';

interface BottomDockProps {
  spreads: AlbumSpread[];
  currentSpreadIndex: number;
  onSelectSpread: (index: number) => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  spreads,
  currentSpreadIndex,
  onSelectSpread,
}) => {
  return (
    <footer className="bg-dark-surface-container-lowest/95 border-t border-dark-outline-variant px-gutter-md lg:px-gutter-lg py-gutter-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <div
          id="spread-tabs"
          className="flex items-center gap-gutter-sm overflow-x-auto scrollbar-thin"
        >
          {spreads.map((spread, idx) => {
            const active = idx === currentSpreadIndex;
            const p1 = idx * 2 + 1;
            const p2 = idx * 2 + 2;
            return (
              <button
                key={spread.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectSpread(idx)}
                className={
                  active
                    ? 'spread-tab inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-secondary text-dark-on-secondary border border-dark-secondary transition-colors duration-state-change shrink-0 cursor-pointer whitespace-nowrap'
                    : 'spread-tab inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-bright transition-colors duration-state-change shrink-0 cursor-pointer whitespace-nowrap'
                }
              >
                <span className="font-label text-label-sm tabular-nums">
                  Págs. {p1}–{p2}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </footer>
  );
};
