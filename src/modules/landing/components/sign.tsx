import type { CSSProperties } from 'react';
import { fitType } from '@/common/helpers/poster-seed';
import { shadeOf, SIGN_INKS } from '@/modules/landing/helpers/shade';

const SHADE = shadeOf(SIGN_INKS, 0.014, 5);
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
