import { EVENT_PRINTS } from '@/modules/buyers/components/event-prints';
import type { FootPrintProps } from '@/modules/buyers/types/components';

/** A row of pictures at the foot of letters in one ink, so that the word is read first: `fill="url(#id)"`. */
export const FootPrint = ({ id, kind, baseline, shift = 0, raise = 0 }: FootPrintProps) => (
  <pattern
    id={id}
    x={`${shift}em`}
    y={baseline}
    width="0.6em"
    height="1.2em"
    viewBox="0 0 48 96"
    patternUnits="userSpaceOnUse"
  >
    <path fill={EVENT_PRINTS[kind].ground} d="M0 0H48V96H0Z" />
    <g transform={`translate(0 ${72 - raise * 80})`}>{EVENT_PRINTS[kind].art}</g>
  </pattern>
);
