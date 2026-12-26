import { range } from '@/common/helpers/range';

const STROKE_COUNT = 24;
const STROKE_PITCH = 6;
const STROKE_WIDTH = 3;

/** Decorative, so the time left must also be written as text. */
export const CountdownStrokes = ({ shareLeft }: { shareLeft: number }) => {
  const strokesLeft = Math.ceil(shareLeft * STROKE_COUNT);
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${STROKE_COUNT * STROKE_PITCH - STROKE_WIDTH} 20`}
      preserveAspectRatio="none"
      className="order-last h-5 w-full basis-full"
    >
      {range(STROKE_COUNT).map((stroke) => {
        const isLeft = stroke < strokesLeft;
        return (
          <rect
            key={stroke}
            x={stroke * STROKE_PITCH}
            width={STROKE_WIDTH}
            y={isLeft ? 0 : 14}
            height={isLeft ? 20 : 6}
            fill="currentColor"
            opacity={isLeft ? 1 : 0.35}
          />
        );
      })}
    </svg>
  );
};
