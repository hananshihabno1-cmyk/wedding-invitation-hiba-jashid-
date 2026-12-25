export const WEDDING_DATE = new Date('2027-12-27T17:00:00');

export const WEDDING_DISPLAY = {
  heroHeading: 'Wedding Day on 27th of December 2027, Monday',
  dateFull: '27 December 2027',
  day: 'Monday',
  time: '5:00 PM',
  shortDate: '27 • 12 • 2027',
  year: '2027',
  monthName: 'December',
  dayNumber: 27,
};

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
  heroCouple: '/images/hero-couple.webp',
  heroArch: '/images/hero-arch.webp',
  venueSketch: '/images/venue-sketch.webp',
  floralCorner: '/images/floral-corner.webp',
};

/**
 * Editable demo venue details — replace with the final auditorium,
 * street address, and destination query / coordinates before launch.
 */
export const VENUE = {
  isDemo: true,
  name: 'Royal Pavilion Auditorium',
  subtitle: 'Sample Venue Placeholder',
  addressLine1: 'Heritage Garden Road, Near City Promenade',
  addressLine2: 'Kerala, India (Demo Address — Update Before Sharing)',
  mapQuery: 'Kerala, India',
  /** Static iframe preview query (falls back gracefully when offline). */
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=75.70%2C11.20%2C75.86%2C11.31&layer=mapnik&marker=11.2588%2C75.7804',
  getDirectionsUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      this.mapQuery,
    )}`;
  },
};

/**
 * Sample Love Story timeline — replace these titles and descriptions
 * with Hiba & Jashid's real story anytime in this single list.
 */
export const LOVE_STORY = [
  {
    id: 'first-meeting',
    side: 'left',
    label: 'Chapter I',
    title: 'First Meeting',
    description:
      'An unexpected meeting at a quiet coffee shop turned an ordinary afternoon into the beginning of everything.',
  },
  {
    id: 'first-impression',
    side: 'right',
    label: 'Chapter II',
    title: 'First Impression',
    description:
      'A gentle smile and an unhurried conversation lingered long after the cups ran empty—a simple moment that became unforgettable.',
  },
  {
    id: 'getting-closer',
    side: 'left',
    label: 'Chapter III',
    title: 'Getting Closer',
    description:
      'Small everyday conversations quietly blossomed into shared laughter, quiet understanding, and something truly special.',
  },
  {
    id: 'the-realisation',
    side: 'right',
    label: 'Chapter IV',
    title: 'The Realisation',
    description:
      'Somewhere between prayers and quiet evenings, they knew this bond was written with warmth, grace, and lasting meaning.',
  },
  {
    id: 'forever-begins',
    side: 'left',
    label: 'Chapter V',
    title: 'Forever Begins',
    description:
      'With gratitude and the blessings of both families, two separate journeys now unite as one.',
  },
];

/**
 * Sample Muslim wedding-day schedule (editable placeholders).
 */
export const SCHEDULE = [
  { id: 'arrival', time: '5:00 PM', title: 'Guest Arrival & Welcome', icon: 'door' },
  { id: 'nikah', time: '5:30 PM', title: 'Nikah Ceremony', icon: 'rings' },
  { id: 'dua', time: '6:00 PM', title: 'Dua & Blessings', icon: 'sparkles' },
  { id: 'photos', time: '6:15 PM', title: 'Family Photographs', icon: 'camera' },
  { id: 'dinner', time: '6:45 PM', title: 'Dinner & Celebration', icon: 'utensils' },
  { id: 'farewell', time: '8:00 PM', title: 'Farewell', icon: 'heart' },
];

export const RSVP_CONFIG = {
  heading: 'Kindly confirm your presence',
  supportingText:
    'Your presence will make our special day even more memorable. Kindly submit your response so we can make the necessary arrangements.',
  maxMembers: 12,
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
export const SEAL_OPEN_FALLBACK_SEC = 8.07;
