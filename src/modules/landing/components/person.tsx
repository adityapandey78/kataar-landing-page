import type { CSSProperties } from 'react';
import { type Look, YOU } from '@/modules/landing/helpers/crowd';

const BODY = 'M9 130V48C9 42 13 38.2 18.6 37.2H29.4C35 38.2 39 42 39 48V130Z';
const SHADE = 'M30 130V48C30 43 29 39.5 26.5 37.2H29.4C35 38.2 39 42 39 48V130Z';

/** The one drawing that all the people of a page use. */
export const PersonDrawing = () => (
  <svg aria-hidden className="absolute size-0">
    <symbol id="person" viewBox="0 0 48 130">
      <path d={BODY} fill="var(--body)" />
      <path d={SHADE} fill="#0a090b" opacity=".28" />
      <circle cx="24" cy="28.6" r="9.4" fill="var(--head)" />
    </symbol>
  </svg>
);

/** `bust`: only the head and the shoulders. */
export function Person({ look = YOU, bust = false, className = '' }: { look?: Look; bust?: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox={bust ? '4 17 40 33' : '6 17 36 113'} className={`block ${className}`} style={{ '--head': look.head, '--body': look.body } as CSSProperties}>
      <use href="#person" width="48" height="130" />
    </svg>
  );
}
