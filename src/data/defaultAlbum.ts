import type { AlbumState, BuiltInTrack } from '../types/album';

export const STITCH_IMAGES = {
  avatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrACKSPNcj8qFvOq_4Bdfe3tU7uidJeBRI-59suKU8Jscdzjb662QL35ZAqsHRxX566xBnthIBZbUk1PUagB2nJH6vcm7qTm0tyS6RpIdpPFT4zIE0uxYUHvzGpXCpLLrwRNzC505xG0WzihjSF_ojXsALZXLs1CbiZOwpSFZE7fXn1QKVVnKkT1SOMhvLedPV0IsSsoNTt1uVhvdFYLU7OyLtPlLEjq4yrqHoBFWfyH9Rz01A',
  childSanta:
    'https://lh3.googleusercontent.com/aida/ALJJyrClY9YApTTYBVzw77-3_7NwWWb20KFRI8EdeGH_dOXSLh8ryzvK0r-_n6cUJKxZfoh_qxHEhCD7lSM7Zw6csrJY-R-M7lftbZSy3XNRtAGXFcueDpPwXDrzSxh1qCedCbxuUsQSL16_hPtMEOv3sG1IhqWDKUC4pJjps-pdv0YKo0yNJYSA5teeEZtdY7UTfTFLR4I4X53Gm4xf0QlFur4gSQe7e1EasFAWrnuYF7deYvSEobU4XCV68g_m',
  familyDinner:
    'https://lh3.googleusercontent.com/aida/ALJJyrCW1LwSmVpXNfLWqrfD6csh9YwzJYpRgfxIB_xrM0m4sGao0_I1cXcKRko-2JLGzdNoX5A98new4xTzWRI-kq0tiuNAjIlZDEogCVxxKq5WmFWr4dEY3w6Ywgk6LFWbzn7xQTXTZIRCBNyGbVZSaWfnXOtFhYRuu2ofGZgIGp5KxnJv8ZjiFG3kfR6WnAwjT7ZXG0qC0Pj91vNdbsEEPJX5PkKc6LcVMxL26Ydmb90SQ4rCF6FaxA14e2tAgdA',
  giftsTree:
    'https://lh3.googleusercontent.com/aida/ALJJyrDufTImGDfV-7wRMwBZ6JXV9vP5BLpxVtqIOMNKvda9Pjc73vakEKKLVVInwNfCLWjWB9s2NYynMizQAh4zQkR8UbtMt4MuK3J3r_quiUmUjQAyLsRHZTNBNApFAz7bWb_B0ZsW1XHeBaY0gb-13GNkNXjc6q5IL_m-Ge9OMEnx446tN28YzxTimLdYGKHLbG7WxtjmH2uhQnR-LyfgqraEemUhwg6by94JjdQxxXuXpDkAUL45TkC7hv4',
  toastLights:
    'https://lh3.googleusercontent.com/aida/ALJJyrCdUfskNCBa90eE7TCALowLBNxFJcq96nS3HS7YEaWvOnNHIq8lhSA_xOojU_eGcgAUcpJDPV1irXDU3dQLBqb6Fdo-HFFVQSlt9wX2xi62KQ_9v1xrsHagUzGTCaCw4vQw7DFvBkCJaWHzyourgAPLWyn3cZZB6j6mpfg-d8RhmXk1oWp-2G_uDVT1JW1EuiwBCB9ZFuBEH-Mp4ZDFIesfVD2s-BI0DPbGbQhnOypyAl1iG9eSP-RAoLPNtw',
};

export const BUILT_IN_TRACKS: BuiltInTrack[] = [
  {
    id: 'otra-navidad-acustica',
    name: 'Otra Navidad — Acústica',
    durationSec: 192,
    durationLabel: '3:12',
    icon: 'music_note',
    timbre: 'acoustic',
  },
  {
    id: 'noche-de-luces-piano',
    name: 'Noche de Luces — Piano',
    durationSec: 168,
    durationLabel: '2:48',
    icon: 'piano',
    timbre: 'piano',
  },
  {
    id: 'brindis-en-familia-guitarra',
    name: 'Brindis en Familia — Guitarra',
    durationSec: 215,
    durationLabel: '3:35',
    icon: 'queue_music',
    timbre: 'guitar',
  },
];

export const DEFAULT_ALBUM_STATE: AlbumState = {
  title: 'Otra Navidad',
  avatarUrl: STITCH_IMAGES.avatar,
  showStamp: true,
  showTree: true,
  selectedTrackId: 'otra-navidad-acustica',
  customTrackName: null,
  customTrackDurationSec: null,
  spreads: [
    {
      id: 'spread-1',
      leftBadge: 'BUGA · EDICIÓN FAMILIAR',
      leftHeading: 'Otra Navidad',
      leftNum: 'PÁG. 01',
      rightNum: 'PÁG. 02',
      note: 'La familia reunida, la mesa y los regalos...',
      slots: [
        { img: STITCH_IMAGES.childSanta, caption: 'El primer regalo' },
        { img: STITCH_IMAGES.familyDinner, caption: 'Cena en familia' },
        { img: STITCH_IMAGES.giftsTree, caption: 'Bajo el árbol' },
      ],
    },
    {
      id: 'spread-2',
      leftBadge: 'RECUERDOS · BRINDIS',
      leftHeading: 'Noche de Luces',
      leftNum: 'PÁG. 03',
      rightNum: 'PÁG. 04',
      note: 'Que nunca falten las risas ni la música en casa.',
      slots: [
        { img: STITCH_IMAGES.toastLights, caption: 'El brindis de medianoche' },
        { img: STITCH_IMAGES.giftsTree, caption: 'Detalles con cariño' },
        { img: STITCH_IMAGES.familyDinner, caption: 'Sobremesa eterna' },
      ],
    },
  ],
};
