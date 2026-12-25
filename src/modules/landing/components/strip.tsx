'use client';

import { useEffect, useState } from 'react';
import { Person } from '@/modules/landing/components/person';
import { hop, QueueLine } from '@/modules/landing/components/queue-line';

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
    <div aria-hidden className="strip" data-shown={shown} data-crowded={crowded}>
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
