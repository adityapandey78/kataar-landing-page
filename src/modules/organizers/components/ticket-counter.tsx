import { INK } from '@/common/constants/ink';
import { range } from '@/common/helpers/range';

export const TicketCounter = () => (
  <svg aria-hidden viewBox="-26 0 532 566" className="waiting-room-counter">
    <path fill={INK.YELLOW} d="M0 24H480V566H0Z" />
    <path fill={INK.OCHRE} d="M0 24H26V566H0Z" />
    <text
      x="240"
      y="206"
      textAnchor="middle"
      fill={INK.BLACK}
      className="font-extrabold"
      fontSize="84"
    >
      TICKETS
    </text>
    <rect x="70" y="244" width="340" height="190" rx="16" fill={INK.BLACK} />
    <rect x="46" y="426" width="388" height="34" rx="10" fill={INK.PAPER} />
    {range(6).map((scallop) => (
      <path
        key={scallop}
        fill={scallop % 2 ? INK.PAPER : INK.BLACK}
        d={`M${-24 + scallop * 88} 0h88v60a44 44 0 0 1-88 0Z`}
      />
    ))}
  </svg>
);
