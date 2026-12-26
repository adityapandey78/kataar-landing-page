import { useId } from 'react';
import { EVENT_PRINTS } from '@/modules/buyers/components/event-prints';
import { FootPrint } from '@/modules/buyers/components/foot-print';
import { EVENT_KIND_NAMES, STAGE_WORD_WIDTH } from '@/modules/buyers/constants/event-kinds';
import type { StageWordProps } from '@/modules/buyers/types/components';

/** Of the font size. */
const CAPITAL_HEIGHT = 0.7;

export const StageWord = ({ kind, fontSize }: StageWordProps) => {
  const patternId = useId();
  const height = Math.round(fontSize * CAPITAL_HEIGHT);
  return (
    <svg aria-hidden viewBox={`0 0 ${STAGE_WORD_WIDTH} ${height}`} fontSize={fontSize}>
      <FootPrint id={patternId} kind={kind} baseline="100%" />
      <text
        y={height}
        textLength={STAGE_WORD_WIDTH}
        fill={`url(#${patternId})`}
        stroke={EVENT_PRINTS[kind].ground}
      >
        {EVENT_KIND_NAMES[kind].toUpperCase()}
      </text>
    </svg>
  );
};
