const PATHS = {
  soft: 'M0,28 C160,8 300,48 480,24 C660,2 820,44 980,22 C1140,4 1300,40 1440,18 L1440,60 L0,60 Z',
  deckle:
    'M0,34 L90,26 L185,36 L270,18 L370,30 L470,16 L580,32 L690,20 L795,35 L905,18 L1015,32 L1130,22 L1245,36 L1350,18 L1440,28 L1440,60 L0,60 Z',
  arch: 'M0,44 Q360,2 720,30 T1440,18 L1440,60 L0,60 Z',
};

/**
 * Lightweight SVG organic paper/wave transition between warm cream & blush bands.
 */
export default function SectionDivider({
  from = '#faf3eb',
  to = '#f1dfd6',
  variant = 'soft',
  flip = false,
}) {
  return (
    <div
      className="pointer-events-none relative w-full overflow-hidden leading-none -my-px select-none"
      style={{ backgroundColor: from }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-11 ${flip ? '-scale-x-100' : ''}`}
      >
        <path d={PATHS[variant] || PATHS.soft} fill={to} />
      </svg>
    </div>
  );
}
