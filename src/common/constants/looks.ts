import type { PersonLook } from '@/common/types/helpers';
import type { ValueOf } from '@/common/types/value-of';

export const BUTTON_TONE = { PRIMARY: 'rani', PLAIN: 'plain' } as const;
export type ButtonTone = ValueOf<typeof BUTTON_TONE>;

export const POSTER_FACE = { FAT: 'fat', SLAB: 'slab' } as const;
export type PosterFace = ValueOf<typeof POSTER_FACE>;

/** Pink is the visitor, and nobody else. On a pink ground they wear black. Both are set in `styles/grounds.css`. */
export const VISITOR_LOOK: PersonLook = {
  head: 'var(--visitor-head)',
  body: 'var(--visitor-body)',
};
