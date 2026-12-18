export interface PhotoSlot {
  img: string;
  caption: string;
}

export interface AlbumSpread {
  id: string;
  leftBadge: string;
  leftHeading: string;
  leftNum: string;
  rightNum: string;
  note: string;
  slots: [PhotoSlot, PhotoSlot, PhotoSlot];
}

export interface BuiltInTrack {
  id: string;
  name: string;
  durationSec: number;
  durationLabel: string;
  icon: 'music_note' | 'piano' | 'queue_music';
  timbre: 'acoustic' | 'piano' | 'guitar';
}

export interface AlbumState {
  title: string;
  avatarUrl: string;
  spreads: AlbumSpread[];
  showStamp: boolean;
  showTree: boolean;
  selectedTrackId: string;
  customTrackName: string | null;
  customTrackDurationSec: number | null;
}
