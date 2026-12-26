'use client';

import { gsap } from 'gsap';
import type { CSSProperties } from 'react';
import { Poster } from '@/common/components/poster';
import { SceneText } from '@/common/components/scene-text';
import { COMEDY_SHOW } from '@/common/constants/example-shows';
import { fillStretch, playMoments, stampDown } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import '@/modules/everything/components/six-nights.css';

const NIGHTS = [
  { date: 'Fri 19 Feb', tickets: 'Sold out', tilt: '-1.3deg' },
  { date: 'Sat 20 Feb', tickets: 'Sold out', tilt: '1deg' },
  { date: 'Sun 21 Feb', tickets: '9 left', tilt: '-0.7deg' },
  { date: 'Fri 26 Feb', tickets: 'On sale', tilt: '1.4deg' },
  { date: 'Sat 27 Feb', tickets: 'On sale', tilt: '-1deg' },
  { date: 'Sun 28 Feb', tickets: 'On sale', tilt: '0.7deg' },
];
const DATES_AT = 0.5;
const ALL_SIX_AT = 0.95;

export const SixNights = () => {
  const sceneRef = useScrollScene<HTMLElement>((section, { scrub }) => {
    const [firstNight, ...otherNights] = gsap.utils.toArray<HTMLElement>('.nights > li');
    const stretch = {
      trigger: section.querySelector('.nights')!,
      start: 'top 80%',
      end: 'top 22%',
    };
    const deal = gsap.timeline({
      scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true },
    });
    for (const night of otherNights) {
      const fromFirstNight = {
        x: () => firstNight!.offsetLeft - night.offsetLeft,
        y: () => firstNight!.offsetTop - night.offsetTop,
        duration: DATES_AT + 0.2,
      };
      deal.from(night, fromFirstNight, 0);
    }
    fillStretch(deal);
    playMoments(stretch, [
      ...gsap.utils.toArray<Element>('.night-date').map((date, index) => ({
        at: DATES_AT + index * 0.08,
        animation: stampDown(date),
      })),
      { at: ALL_SIX_AT, animation: stampDown('.nights-note') },
    ]);
  });
  return (
    <section ref={sceneRef} aria-labelledby="nights-title" className="scene six-nights">
      <SceneText
        titleId="nights-title"
        topic="More than one night"
        title="Full house? Add another night."
        text="Each date has its own seats and its own sales, and buyers find them all on one page."
      />
      <p className="nights-note">One poster, six nights.</p>
      <ul className="nights">
        {NIGHTS.map(({ date, tickets, tilt }) => (
          <li key={date} style={{ '--tilt': tilt } as CSSProperties}>
            <Poster seed={COMEDY_SHOW.id} name={COMEDY_SHOW.name} />
            <p className="night-date">
              <b className="display">{date}</b> {tickets}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};
