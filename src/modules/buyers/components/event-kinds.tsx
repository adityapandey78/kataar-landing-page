'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { GROUND } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { CURTAIN_BAND_PATH, CURTAIN_PATH } from '@/common/constants/logo';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { StageAudience } from '@/modules/buyers/components/stage-audience';
import { StageWord } from '@/modules/buyers/components/stage-word';
import { EVENT_KIND_NAMES, STAGE_WORDS } from '@/modules/buyers/constants/event-kinds';
import { CURTAIN_HEIGHT, CURTAIN_TOP, HIDDEN_FOLDS_PATH } from '@/modules/buyers/helpers/curtain';
import { playEventKinds } from '@/modules/buyers/helpers/event-kinds-scene';
import { ANY, searchLink } from '@/modules/buyers/helpers/event-search';
import '@/modules/buyers/components/event-kinds.css';

export const EventKinds = () => {
  const sceneRef = useScrollScene<HTMLDivElement>(playEventKinds);
  return (
    <div
      ref={sceneRef}
      className={`${GROUND.BLACK} pinned pinned-wide event-kinds-scene`}
      style={{ '--pinned-screens': 1.4 } as CSSProperties}
    >
      <section aria-labelledby="kinds-title" className={`${GROUND.BLACK} event-kinds`}>
        <svg
          aria-hidden
          viewBox={`0 ${CURTAIN_TOP} 80 ${CURTAIN_HEIGHT}`}
          className="event-kinds-curtain"
        >
          <path className="curtain-folds" fill={INK.DARK_PINK} d={HIDDEN_FOLDS_PATH} />
          <path className="curtain-cloths" fill={INK.PINK} d={CURTAIN_PATH} />
          <path className="curtain-band" fill={INK.AMBER} d={CURTAIN_BAND_PATH} />
        </svg>
        <h2 id="kinds-title" className="headline event-kinds-title">
          So, what's on?
        </h2>
        <div className="event-kinds-words">
          {STAGE_WORDS.map(({ kind, fontSize }) => (
            <Link key={kind} href={searchLink(kind, ANY)} aria-label={EVENT_KIND_NAMES[kind]}>
              <StageWord kind={kind} fontSize={fontSize} />
            </Link>
          ))}
        </div>
        <StageAudience />
      </section>
    </div>
  );
};
