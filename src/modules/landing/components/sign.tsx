import type { CSSProperties } from 'react';
import { fitType } from '@/common/helpers/poster-seed';

const STEP = 0.014;
const INKS = ['#ff3d7f', '#ffb84d', '#2440e0'];
const STEPS_OF_EACH = 5;
/** A hard shade that falls to the lower right, one ink after another, as sign painters do it. */
const SHADE = INKS.flatMap((ink, i) =>
  Array.from({ length: STEPS_OF_EACH }, (_, step) => {
    const far = ((i * STEPS_OF_EACH + step + 1) * STEP).toFixed(3);
    return `${far}em ${far}em 0 ${ink}`;
  }),
).join(', ');
const LETTERS = { glyph: 0.49, leading: 0.86 };

/** Room for the letters, in parts of a hundred of the width. A phone gives them two or three lines. */
const NARROW = { width: 92, height: 50, max: 24, ...LETTERS };
const WIDE = { width: 94, height: 21, max: 15, ...LETTERS };

/** The name of a show, as large as the place allows. */
export const Sign = ({ name }: { name: string }) => (
  <div aria-hidden className="sign">
    <p style={{ '--narrow': `${fitType(name, NARROW)}cqw`, '--wide': `${fitType(name, WIDE)}cqw`, textShadow: SHADE } as CSSProperties}>{name}</p>
  </div>
);
