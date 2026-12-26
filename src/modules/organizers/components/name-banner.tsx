import type { CSSProperties } from 'react';
import { INK } from '@/common/constants/ink';
import { letterShadow } from '@/common/helpers/letter-shadow';
import { fitType } from '@/common/helpers/poster-seed';
import '@/modules/organizers/components/name-banner.css';

const LETTER_SHADOW = letterShadow(0.014, 5, [INK.PINK, INK.AMBER, INK.VIOLET]);
const LETTERS = { glyph: 0.49, leading: 0.86 };
const NARROW_BOX = { width: 92, height: 50, max: 24, ...LETTERS };
const WIDE_BOX = { width: 94, height: 21, max: 15, ...LETTERS };

export const NameBanner = ({ name }: { name: string }) => {
  const style = {
    '--narrow-size': `${fitType(name, NARROW_BOX)}cqw`,
    '--wide-size': `${fitType(name, WIDE_BOX)}cqw`,
    textShadow: LETTER_SHADOW,
  } as CSSProperties;
  return (
    <div aria-hidden className="name-banner">
      <p style={style}>{name}</p>
    </div>
  );
};
