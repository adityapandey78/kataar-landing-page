'use client';

import { gsap } from 'gsap';
import { Words } from '@/modules/landing/components/group';
import { Person } from '@/modules/landing/components/person';
import { STAMPED } from '@/modules/landing/components/steps';
import { happenAt, useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const SIGNS = [
  ['How hard', 'Easy. Up to 4 hours on your feet, partly uphill. Think 10 floors of stairs with one short rest.'],
  ['Included', 'A guide, breakfast, tea'],
  ['If the weather is bad', "May be called off if it's dangerous. Then you get all your money back."],
] as const;
const TO_BRING = ['Water', 'Shoes with grip', 'Torch', 'Something warm'];
const FALLS = { duration: 0.42, ease: 'power2.in', paused: true };
/** The sun is up when the bag is packed. */
const [SUNRISE, EACH, PACKED] = [0.6, 0.18, 0.85];

/** What goes in, in the order of the labels, and the bag in front of it. */
const BAG = (
  <svg viewBox="-10 -14 290 310" className="trek-bag">
    <path d="M70 70V44a34 34 0 0 1 68 0v26" fill="none" stroke="#0a090b" strokeWidth="12" />
    <g className="packs">
      <g transform="rotate(-9 50 60)">
        <rect x="34" width="26" height="16" rx="4" fill="#e5371f" />
        <rect x="24" y="14" width="46" height="90" rx="12" fill="#2440e0" />
        <rect x="24" y="36" width="46" height="16" fill="#f8f3ea" />
      </g>
    </g>
    <g className="packs">
      <path d="M196 214q34 0 34 22" fill="none" stroke="#0a090b" strokeWidth="6" />
      <path fill="#e5371f" d="M206 232h34v26l34 12v16h-68z" />
      <path fill="#0a090b" d="M204 284h72v9h-72z" />
    </g>
    <g className="packs">
      <g transform="rotate(10 170 60)">
        <path fill="#ffb84d" d="M142 6h56l-12 30h-32z" />
        <rect x="154" y="36" width="32" height="60" rx="6" fill="#0a090b" />
      </g>
    </g>
    <g className="packs">
      <rect x="78" y="34" width="60" height="60" rx="18" fill="#0f7f8c" />
      <path fill="#f8f3ea" d="M78 46h60v7H78z" />
    </g>
    <rect y="62" width="220" height="210" rx="46" fill="#f8b617" />
    <path fill="#0a090b" opacity=".18" d="M170 62h4a46 46 0 0 1 46 46v118a46 46 0 0 1-46 46h-4z" />
  </svg>
);

/** What a page says before a trek: read at home, packed at home. */
export function Trek() {
  const scene = useScrollScene<HTMLElement>((trek, { scrub }) => {
    const stretch = { trigger: trek, start: 'top 60%', end: 'bottom 95%' };
    gsap.timeline({ scrollTrigger: { ...stretch, scrub } }).from('.sun', { y: 144, duration: SUNRISE }, 0).set({}, {}, 1);
    const [things, labels] = [gsap.utils.toArray<Element>('.packs'), gsap.utils.toArray<Element>('.trek-labels .label')];
    happenAt(stretch, [
      ...things.map((thing, i): [number, gsap.core.Tween] => [i * EACH + 0.05, gsap.from(thing, { y: -200, opacity: 0, ...FALLS })]),
      ...labels.map((label, i): [number, gsap.core.Tween] => [i * EACH + 0.12, gsap.from(label, { y: -10, opacity: 0, ...STAMPED })]),
      [PACKED, gsap.from('.trek .stamp', { y: -10, opacity: 0, ...STAMPED })],
    ]);
  });
  return (
    <section ref={scene} aria-labelledby="trek-title" className="scene trek">
      <Words id="trek-title" name="Before you go" title="Know the hill before you climb it." says="How hard it is, what to bring, what happens in bad weather: read it at home, not halfway up." />
      <svg aria-hidden viewBox="0 0 1440 720" preserveAspectRatio="xMaxYMax slice" className="hill">
        <circle cx="1010" cy="190" r="125" fill="#e5371f" className="sun" />
        <path fill="#a80f47" d="M560 720L1230 120L1440 280V720Z" />
        <path fill="#5c1537" d="M0 720V600L330 540L700 340L850 400L1130 250L1440 470V720Z" />
      </svg>
      <p className="trek-flag">
        <b className="display">Not Far, They Said</b> Sun 17 Jan 2027
      </p>
      <ul>
        {SIGNS.map(([what, says]) => (
          <li key={what} className="trek-sign">
            <b className="display">{what}</b> {says}
          </li>
        ))}
      </ul>
      <p className="sr-only">A backpack fills up with what the trek's page says to bring: {TO_BRING.join(', ').toLowerCase()}.</p>
      <div aria-hidden className="trek-you">
        <Person />
        {BAG}
        <div className="trek-labels">
          {TO_BRING.map((thing) => (
            <b key={thing} className="label">
              {thing}
            </b>
          ))}
        </div>
        <b className="stamp display">Packed</b>
      </div>
    </section>
  );
}
