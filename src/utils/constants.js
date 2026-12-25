export const WEDDING_DATE = new Date('2026-05-21T17:00:00');

export const COUPLE = {
  bride: { first: 'Hiba', last: 'Sherin' },
  groom: { first: 'Jashid', last: 'Bin Basheer' },
};

export const QUOTE = 'Bound by destiny, sealed with love.';

export const ASSETS = {
  envelope: '/images/letter.webp',
  seal: '/images/seal.png',
  sealOpenSound: '/audio/seal-open.mp3',
  piano: '/audio/piano.mp3',
  trailer: '/video/trailer.mp4',
};

/**
 * letter.webp is 941×1672. The printed flap seal sits slightly right and below
 * image center with desk-perspective foreshortening and a slight CCW tilt.
 */
export const ENVELOPE = {
  width: 941,
  height: 1672,
  sealX: 52.5,
  sealY: 54.4,
  sealSize: 26.6,
  sealScaleY: 0.85,
  sealRotate: -5.5,
};

export const EASE_LUXURY = [0.22, 1, 0.36, 1];
