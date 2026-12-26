export const MEDIA = {
  MOTION_ALLOWED: '(prefers-reduced-motion: no-preference)',
  DESKTOP: '(width >= 64rem)',
  /** Room enough to pin a scene of four pictures. `styles/page.css` asks the same for `.pinned-wide`. */
  CAN_PIN_WIDE: '(width >= 64rem) and (height >= 42rem)',
  TOUCH: '(pointer: coarse)',
  MOUSE: '(pointer: fine)',
} as const;
