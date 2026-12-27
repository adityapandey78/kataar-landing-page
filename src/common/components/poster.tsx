import { POSTER_ART } from '@/common/components/poster-art';
import { fitType, paletteFor, pickBySeed, randomFrom } from '@/common/helpers/poster-seed';
import type { Palette } from '@/common/types/helpers';

const FACES = {
  fat: { className: 'font-display tracking-[-0.03em]', glyph: 0.56, leading: 0.94 },
  slab: {
    className: 'font-extrabold uppercase font-stretch-condensed tracking-[-0.025em]',
    glyph: 0.49,
    leading: 0.82,
  },
};

export const Poster = ({
  seed,
  name,
  palette = paletteFor(seed),
  className = '',
}: {
  seed: string;
  name: string;
  palette?: Palette;
  className?: string;
}) => {
  const art = POSTER_ART[pickBySeed(seed, POSTER_ART.length)]!;
  const face = FACES[art.type.face];
  return (
    <div aria-hidden className={`poster grain ${className}`}>
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        {art.draw(palette, randomFrom(seed))}
      </svg>
      <div className={`absolute ${art.type.at}`} style={{ color: art.type.color(palette) }}>
        <span
          className={`block text-balance ${face.className}`}
          style={{
            fontSize: `${fitType(name, { ...art.type, ...face })}cqw`,
            lineHeight: face.leading,
          }}
        >
          {name}
        </span>
      </div>
    </div>
  );
};
