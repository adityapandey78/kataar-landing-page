'use client';

import { gsap } from 'gsap';
import { Person } from '@/common/components/person';
import { SceneText } from '@/common/components/scene-text';
import { INK } from '@/common/constants/ink';
import { fillStretch, playMoments, stampDown } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { Backpack } from '@/modules/everything/components/backpack';
import '@/modules/everything/components/trek.css';

const SIGNS = [
  {
    title: 'How hard',
    text: 'Easy. Up to 4 hours on your feet, partly uphill. Think 10 floors of stairs with one short rest.',
  },
  { title: 'Included', text: 'A guide, breakfast, tea' },
  {
    title: 'If the weather is bad',
    text: "May be called off if it's dangerous. Then you get all your money back.",
  },
];
const THINGS_TO_BRING = ['Water', 'Shoes with grip', 'Torch', 'Something warm'];

const SUNRISE_TIME = 0.6;
const TIME_PER_THING = 0.18;
const PACKED_AT = 0.85;
const FALL = { y: -200, opacity: 0, duration: 0.42, ease: 'power2.in', paused: true };

export const Trek = () => {
  const sceneRef = useScrollScene<HTMLElement>((section, { scrub }) => {
    const stretch = { trigger: section, start: 'top 60%', end: 'bottom 95%' };
    const sunrise = gsap.timeline({ scrollTrigger: { ...stretch, scrub } });
    fillStretch(sunrise.from('.trek-sun', { y: 144, duration: SUNRISE_TIME }));
    const things = gsap.utils.toArray<Element>('.packed-thing');
    const labels = gsap.utils.toArray<Element>('.trek-labels .scene-label');
    playMoments(stretch, [
      ...things.map((thing, index) => ({
        at: index * TIME_PER_THING + 0.05,
        animation: gsap.from(thing, FALL),
      })),
      ...labels.map((label, index) => ({
        at: index * TIME_PER_THING + 0.12,
        animation: stampDown(label),
      })),
      { at: PACKED_AT, animation: stampDown('.trek .stamp') },
    ]);
  });
  return (
    <section ref={sceneRef} aria-labelledby="trek-title" className="scene trek">
      <SceneText
        titleId="trek-title"
        topic="Before you go"
        title="Know the hill before you climb it."
        text="How hard it is, what to bring, what happens in bad weather: read it at home, not halfway up."
      />
      <Hill />
      <p className="trek-flag">
        <b className="display">Not Far, They Said</b> Sun 17 Jan 2027
      </p>
      <ul>
        {SIGNS.map(({ title, text }) => (
          <li key={title} className="trek-sign">
            <b className="display">{title}</b> {text}
          </li>
        ))}
      </ul>
      <p className="sr-only">
        A backpack fills up with what the trek's page says to bring:{' '}
        {THINGS_TO_BRING.join(', ').toLowerCase()}.
      </p>
      <div aria-hidden className="trek-visitor">
        <Person />
        <Backpack />
        <div className="trek-labels">
          {THINGS_TO_BRING.map((thing) => (
            <b key={thing} className="scene-label">
              {thing}
            </b>
          ))}
        </div>
        <b className="stamp display">Packed</b>
      </div>
    </section>
  );
};

const Hill = () => (
  <svg
    aria-hidden
    viewBox="0 0 1440 720"
    preserveAspectRatio="xMaxYMax slice"
    className="trek-hill"
  >
    <circle cx="1010" cy="190" r="125" fill={INK.YELLOW} className="trek-sun" />
    <path fill={INK.BLUE} d="M560 720L1230 120L1440 280V720Z" />
    <path fill={INK.DARK_BLUE} d="M0 720V600L330 540L700 340L850 400L1130 250L1440 470V720Z" />
  </svg>
);
