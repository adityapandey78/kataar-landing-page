import type { CSSProperties } from 'react';
import { type Look, LOOKS } from '@/modules/landing/helpers/crowd';

const CHAIR = 60;
export const PITCH = 66;
/** Where the back of a chair begins, from the last row to the one next to us. */
const ROWS = [96, 172, 248];
const IN_ROW = 5;

interface Props {
  chair: { free: string; taken: string };
  /** Who sits where, counted from the far left. */
  sits(seat: number): Look | null;
  /** The visitor's, with its name over it. */
  mine?: { seat: number; name: string };
}

interface ChairProps {
  left: number;
  top: number;
  fill: string;
  who: Look | null;
  className?: string;
}

/** A chair from behind, and whoever sits in it. */
export const Chair = ({ left, top, fill, who, className = 'sits' }: ChairProps) => (
  <>
    {who && (
      <g className={className}>
        <svg x={left - 6} y={top - 68} width={72} height={104} viewBox="0 0 48 69.3">
          <use href="#person" width="48" height="130" style={{ '--head': who.head, '--body': who.body } as CSSProperties} />
        </svg>
      </g>
    )}
    <rect x={left} y={top} width={CHAIR} height={64} rx={14} fill={fill} />
  </>
);

function colourOf(mine: boolean, taken: boolean, chair: Props['chair']): string {
  if (mine) return LOOKS.rani;
  return taken ? chair.taken : chair.free;
}

/** Three rows from behind, a little to the side of each other so that everybody sees something. */
export const SeatRows = ({ chair, sits, mine }: Props) => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMax slice">
    {ROWS.map((top, row) =>
      Array.from({ length: IN_ROW }, (_, i) => {
        const seat = row * IN_ROW + i;
        const left = i * PITCH - PITCH / 2 + (row % 2) * (PITCH / 2) - 12;
        const look = sits(seat);
        return (
          <g key={seat}>
            <Chair left={left} top={top} who={look} fill={colourOf(seat === mine?.seat, look !== null, chair)} className={seat === mine?.seat ? 'sits sits-mine' : 'sits'} />
            {seat === mine?.seat && (
              <g className="sat-name">
                <path fill="#f8f3ea" d={`M${left - 3} ${top - 88}h66v34h-25l-8 9l-8-9h-25z`} />
                <text x={left + CHAIR / 2} y={top - 62} textAnchor="middle" fontSize="25" fill="#0a090b" className="font-extrabold">
                  {mine.name}
                </text>
              </g>
            )}
          </g>
        );
      }),
    )}
  </svg>
);
