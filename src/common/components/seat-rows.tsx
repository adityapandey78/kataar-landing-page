import { PersonFigure } from '@/common/components/person';
import { INK } from '@/common/constants/ink';
import { range } from '@/common/helpers/range';
import type { ChairProps, SeatRowsProps } from '@/common/types/components';

export const CHAIR_PITCH = 66;
const CHAIR_WIDTH = 60;
const ROW_TOPS = [96, 172, 248];
const CHAIRS_IN_ROW = 5;

export const Chair = ({ left, top, fill, sitter, className = 'sitter' }: ChairProps) => (
  <>
    {sitter && (
      <g className={className}>
        <svg x={left - 6} y={top - 68} width={72} height={104} viewBox="0 0 48 69.3">
          <PersonFigure look={sitter} width={48} height={130} />
        </svg>
      </g>
    )}
    <rect x={left} y={top} width={CHAIR_WIDTH} height={64} rx={14} fill={fill} />
  </>
);

/** Every other row stands a little to the side, so that everybody sees something. */
export const SeatRows = ({ chairFill, sitterOf, visitorSeat }: SeatRowsProps) => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMax slice">
    {ROW_TOPS.map((top, row) =>
      range(CHAIRS_IN_ROW).map((chair) => {
        const seat = row * CHAIRS_IN_ROW + chair;
        const left = chair * CHAIR_PITCH - CHAIR_PITCH / 2 + (row % 2) * (CHAIR_PITCH / 2) - 12;
        const sitter = sitterOf(seat);
        const usualFill = sitter ? chairFill.taken : chairFill.free;
        const isVisitorSeat = seat === visitorSeat?.seat;
        return (
          <g key={seat}>
            <Chair
              left={left}
              top={top}
              sitter={sitter}
              fill={isVisitorSeat ? INK.PINK : usualFill}
              className={isVisitorSeat ? 'sitter sitter-visitor' : 'sitter'}
            />
            {isVisitorSeat && <SeatNameSign left={left} top={top} name={visitorSeat.name} />}
          </g>
        );
      }),
    )}
  </svg>
);

const SeatNameSign = ({ left, top, name }: { left: number; top: number; name: string }) => (
  <g className="seat-name-sign">
    <path fill={INK.PAPER} d={`M${left - 3} ${top - 88}h66v34h-25l-8 9l-8-9h-25z`} />
    <text
      x={left + CHAIR_WIDTH / 2}
      y={top - 62}
      textAnchor="middle"
      fontSize="25"
      fill={INK.BLACK}
      className="font-extrabold"
    >
      {name}
    </text>
  </g>
);
