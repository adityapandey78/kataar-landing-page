import { INK } from '@/common/constants/ink';

const PATTERN_ID = 'awning';
const SCALLOP = 88;

export const Awning = () => (
  <svg aria-hidden className="block w-full">
    <pattern id={PATTERN_ID} width={SCALLOP * 2} height="104" patternUnits="userSpaceOnUse">
      <path fill={INK.VIOLET} d={`M0 0H${SCALLOP}V60A44 44 0 0 1 0 60Z`} />
      <path fill={INK.PAPER} d={`M${SCALLOP} 0H${SCALLOP * 2}V60A44 44 0 0 1 ${SCALLOP} 60Z`} />
    </pattern>
    <rect width="100%" height="104" fill={`url(#${PATTERN_ID})`} />
  </svg>
);
