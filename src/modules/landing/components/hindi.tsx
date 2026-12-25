'use client';

import { gsap } from 'gsap';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

/** The four signs of the word. */
const SIGNS = [
  'M47 0H74V29C100 29 114 38 114 53C114 67 104 74.5 89 74.5C85 74.5 82 74 80 73V62.8C81 63.3 82 63.5 83 63.5C86 63.5 87 59 87 53C87 44 83 39.5 74 39.5V78H47V69C43 72 38 74.5 31 74.5C16 74.5 5 67 5 53C5 38 20 29 47 29zM47 39.5C37 39.5 32 44 32 53C32 60 34.5 64 39 64C42 64 45 62 47 57z',
  'M171 0H198V78H171V40C156 40 148 45 148 54C148 63 151 68.5 158.5 68.5C160.5 68.5 162.5 68.1 164 67.5V78C161 79 157 79.5 151 79.5C133 79.5 121 70 121 55C121 38 138 29 171 29z',
  'M207 0H234V78H207z',
  'M259 0H287V13C297 15.5 303 22 303 31C303 42.5 293 49 277 51L304 78H274L244 48V39.5C266 40.5 276 36.5 276 27C276 18.5 270 13 259 13z',
];
/** From out of sight, in the units of the drawing. */
const ALONG_THE_CORD = 420;

/** कतार on a pink cord. Its signs come along it and queue up, one behind the other. */
export function Hindi({ className = '' }: { className?: string }) {
  const scene = useScrollScene<HTMLDivElement>((word, { scrub }) => {
    gsap.from('.hindi-sign', { x: ALONG_THE_CORD, duration: 1, stagger: 0.6, scrollTrigger: { trigger: word, start: 'top 90%', end: 'top 35%', scrub } });
  });
  return (
    <div ref={scene} className={`hindi ${className}`}>
      <svg role="img" aria-label="कतार" lang="hi" viewBox="0 -3 309 84" className="block w-full overflow-visible">
        <path className="hindi-cord" d="M-400 0H700" stroke="#ff3d7f" strokeWidth="2.4" />
        {SIGNS.map((sign) => (
          <path key={sign} fill="currentColor" d={sign} className="hindi-sign" />
        ))}
      </svg>
    </div>
  );
}
