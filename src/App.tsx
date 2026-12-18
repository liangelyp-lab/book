import { useCallback, useEffect, useRef, useState } from 'react';
import { AlbumSpreadEditor, type FlipTransition } from './components/AlbumSpreadEditor';
import { BottomDock } from './components/BottomDock';
import { ShareModal } from './components/ShareModal';
import { StudioHeader } from './components/StudioHeader';
import { DEFAULT_ALBUM_STATE } from './data/defaultAlbum';
import type { AlbumSpread } from './types/album';
import { ambientSynth } from './utils/audioPlayer';

const LOCKED_TRACK_NAME = 'Otra Navidad - Buga';
const LOCKED_TRACK_DURATION_SEC = 192; // 3:12
const FLIP_DURATION_MS = 760;

export default function App() {
  const spreads: AlbumSpread[] = DEFAULT_ALBUM_STATE.spreads;
  const [currentSpread, setCurrentSpread] = useState(0);
  const [flipTransition, setFlipTransition] = useState<FlipTransition | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Locked audio playback state for "Otra Navidad - Buga"
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(24);
  const flipTimeoutRef = useRef<number | null>(null);

  // Cleanup timeouts & synth on unmount
  useEffect(() => {
    return () => {
      ambientSynth.stop();
      if (flipTimeoutRef.current !== null) {
        window.clearTimeout(flipTimeoutRef.current);
      }
    };
  }, []);

  // Manage built-in synth playback
  useEffect(() => {
    if (isPlaying) {
      ambientSynth.start('acoustic');
    } else {
      ambientSynth.stop();
    }
  }, [isPlaying]);

  // Advance timer while playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTimeSec((prev) => (prev + 1 >= LOCKED_TRACK_DURATION_SEC ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const flipToSpread = useCallback(
    (targetIdx: number) => {
      if (
        flipTransition !== null ||
        targetIdx === currentSpread ||
        targetIdx < 0 ||
        targetIdx >= spreads.length
      ) {
        return;
      }

      const direction = targetIdx > currentSpread ? 'next' : 'prev';
      const fromSpread = spreads[currentSpread];
      const toSpread = spreads[targetIdx];

      setFlipTransition({
        direction,
        fromSpread,
        toSpread,
      });

      flipTimeoutRef.current = window.setTimeout(() => {
        setCurrentSpread(targetIdx);
        setFlipTransition(null);
      }, FLIP_DURATION_MS);
    },
    [flipTransition, currentSpread, spreads]
  );

  // Keyboard arrow navigation in Preview Mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isShareModalOpen) return;
      if (e.key === 'ArrowRight') {
        flipToSpread(currentSpread + 1);
      } else if (e.key === 'ArrowLeft') {
        flipToSpread(currentSpread - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isShareModalOpen, currentSpread, flipToSpread]);

  const handleSeek = (ratio: number) => {
    setCurrentTimeSec(Math.round(ratio * LOCKED_TRACK_DURATION_SEC));
  };

  const activeSpread = spreads[currentSpread] ?? spreads[0];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-dark-surface text-dark-on-surface">
      <StudioHeader
        isPlaying={isPlaying}
        currentTimeSec={currentTimeSec}
        durationSec={LOCKED_TRACK_DURATION_SEC}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onSeek={handleSeek}
        onOpenShareModal={() => setIsShareModalOpen(true)}
      />

      <AlbumSpreadEditor
        spread={activeSpread}
        spreadIndex={currentSpread}
        totalSpreads={spreads.length}
        flipTransition={flipTransition}
        onPrevSpread={() => flipToSpread(currentSpread - 1)}
        onNextSpread={() => flipToSpread(currentSpread + 1)}
      />

      <BottomDock
        spreads={spreads}
        currentSpreadIndex={currentSpread}
        onSelectSpread={flipToSpread}
      />

      <ShareModal
        isOpen={isShareModalOpen}
        albumTitle={DEFAULT_ALBUM_STATE.title}
        trackName={LOCKED_TRACK_NAME}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
