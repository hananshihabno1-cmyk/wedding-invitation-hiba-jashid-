import { ASSETS } from '../utils/constants';

const CORNER_CLASSES = {
  'bottom-left': 'bottom-0 left-0',
  'bottom-right': 'bottom-0 right-0 -scale-x-100',
  'top-left': 'top-0 left-0 -scale-y-100',
  'top-right': 'top-0 right-0 -scale-x-100 -scale-y-100',
};

/**
 * Reusable watercolor floral corner accent blended seamlessly over warm cream/blush.
 */
export default function FloralDecor({
  position = 'bottom-left',
  className = 'w-28 sm:w-36 opacity-90',
}) {
  return (
    <img
      src={ASSETS.floralCorner}
      alt=""
      aria-hidden
      draggable={false}
      loading="lazy"
      className={`pointer-events-none absolute select-none ${
        CORNER_CLASSES[position] || CORNER_CLASSES['bottom-left']
      } ${className}`}
    />
  );
}
