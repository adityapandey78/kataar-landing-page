'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useState } from 'react';
import { Person } from '@/modules/landing/components/person';
import { hop, QueueLine } from '@/modules/landing/components/queue-line';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const PLACES = 40;

interface Props {
  /** What stands beside the pink figure. */
  says: string;
  /** Nobody is ahead any more once they have all gone in. */
  ahead: boolean;
  behind: number;
  moved: number;
  /** Thousands stand closer than a hundred. */
  crowded?: boolean;
}

/** The queue that goes along at the lower edge. It is gone on the first and the last screen, which have a large one of their own, and where it has nothing to say (`data-rest`). Only a picture: the sections say the same in words. */
export function Strip({ says, ahead, behind, moved, crowded = false }: Props) {
  const [shown, setShown] = useState(false);
  // Whoever is ahead goes in while the counter comes up, and stays in
  const queue = useScrollScene<HTMLDivElement>(() => {
    const counter = document.querySelector('[data-turn]');
    if (!counter) return;
    const goIn = gsap.to('.strip-ahead', { x: '100vw', duration: 1, paused: true });
    ScrollTrigger.create({
      trigger: counter,
      start: 'top bottom',
      end: 'top 50%',
      onUpdate: ({ progress }) => progress > goIn.progress() && gsap.to(goIn, { progress, duration: 0.3, overwrite: true }),
    });
  });
  useEffect(() => {
    const inView = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inView.add(target);
          else inView.delete(target);
        }
        setShown(inView.size === 0);
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const end of document.querySelectorAll('[data-first], [data-rest], [data-last], .foot')) observer.observe(end);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={queue} aria-hidden className="strip" data-shown={shown} data-crowded={crowded}>
      <div className="strip-side strip-behind">
        <QueueLine still people={Math.min(PLACES, behind)} moved={moved} from={7} />
      </div>
      <span className="strip-you">
        <Person className={hop(moved)} />
      </span>
      <b className="figures">{says}</b>
      <div className="strip-side strip-ahead" data-gone={!ahead}>
        <QueueLine still people={PLACES} moved={moved} />
      </div>
      <i key={moved} className="strip-slabs" />
    </div>
  );
}
