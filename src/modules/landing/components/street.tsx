import type { ReactNode } from 'react';

const SCALLOP = 88;
const HOURS = Array.from({ length: 12 }, (_, hour) => hour);

/** The awning over the counter, as wide as it has to be. */
export function Awning({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg aria-hidden className={`block w-full ${className}`}>
      <pattern id={id} width={SCALLOP * 2} height="104" patternUnits="userSpaceOnUse">
        <path fill="#e5371f" d={`M0 0H${SCALLOP}V60A44 44 0 0 1 0 60Z`} />
        <path fill="#f8f3ea" d={`M${SCALLOP} 0H${SCALLOP * 2}V60A44 44 0 0 1 ${SCALLOP} 60Z`} />
      </pattern>
      <rect width="100%" height="104" fill={`url(#${id})`} />
    </svg>
  );
}

/** The ticket counter from outside. */
export const Counter = ({ className = '' }: { className?: string }) => (
  <svg aria-hidden viewBox="-26 0 532 566" className={className}>
    <path fill="#a80f47" d="M0 24H480V566H0Z" />
    <path fill="#7d0b35" d="M0 24H26V566H0Z" />
    <text x="240" y="206" textAnchor="middle" fill="#f8f3ea" className="font-extrabold" fontSize="84">
      TICKETS
    </text>
    <rect x="70" y="244" width="340" height="190" rx="16" fill="#0a090b" />
    <rect x="46" y="426" width="388" height="34" rx="10" fill="#f8f3ea" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} fill={i % 2 ? '#f8f3ea' : '#e5371f'} d={`M${-24 + i * 88} 0h88v60a44 44 0 0 1-88 0Z`} />
    ))}
  </svg>
);

/** `hours`: how far the small hand is, as on a clock. */
export const Clock = ({ hours, className = '' }: { hours: number; className?: string }) => (
  <svg aria-hidden viewBox="-150 -150 300 300" className={`clock ${className}`}>
    <circle r="150" fill="#0a090b" />
    <circle r="130" fill="#f8f3ea" />
    {HOURS.map((hour) => (
      <rect key={hour} x="-5" y="-118" width="10" height={hour % 3 ? 14 : 26} rx="5" fill="#0a090b" transform={`rotate(${hour * 30})`} />
    ))}
    <rect x="-9" y="-66" width="18" height="78" rx="9" fill="#ff3d7f" style={{ transform: `rotate(${hours * 30}deg)` }} />
    <rect x="-7" y="-100" width="14" height="112" rx="7" fill="#0a090b" style={{ transform: `rotate(${hours * 360}deg)` }} />
    <circle r="13" fill="#0a090b" />
  </svg>
);

/** A wall, a pavement, and whoever stands on it. */
export const Street = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={`street ${className}`}>
    <div className="street-wall" />
    <div className="street-pavement" />
    {children}
  </div>
);
