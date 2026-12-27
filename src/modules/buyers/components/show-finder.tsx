'use client';

import { gsap } from 'gsap';
import type { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Person } from '@/common/components/person';
import { ShowQueue } from '@/common/components/show-queue';
import { Switch } from '@/common/components/switch';
import { GROUND } from '@/common/constants/ground';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import type { SceneScreen } from '@/common/types/hooks';
import {
  EXAMPLE_TODAY,
  SHOW_FILTERS,
  type ShowFilter,
} from '@/modules/buyers/constants/show-filters';
import {
  filteredOutReason,
  filterQueue,
  queueSummary,
} from '@/modules/buyers/helpers/filtered-queue';
import '@/modules/buyers/components/show-finder.css';

const VISITOR_STEPS = 8;
/** Of those that are filtered out, the one that the reason hangs over. */
const REASON_OVER = 2;

export const ShowFinder = () => {
  const [filters, setFilters] = useState<ReadonlySet<ShowFilter>>(new Set());
  const queue = filterQueue(filters);
  const showUnderReason = queue.filter(({ isFilteredOut }) => isFilteredOut)[REASON_OVER];
  const trackRef = useRef<HTMLDivElement>(null);
  const walkRef = useRef<ScrollTrigger>(null);
  const sceneRef = useScrollScene<HTMLElement>((section, { isWide, scrub }) => {
    const zone = section.querySelector<HTMLElement>('.queue')!;
    raisePosters(zone, scrub);
    // On a phone the finger moves the queue
    if (!isWide) {
      return;
    }
    const walk = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom 40%',
        scrub,
        invalidateOnRefresh: true,
      },
    });
    const hiddenWidth = () => Math.max(0, queueWidth(zone) - zone.clientWidth);
    walk.to('.queue-track', { x: () => -hiddenWidth(), duration: 1 }, 0);
    walk.to(
      '.queue-visitor > svg',
      {
        yPercent: -2,
        duration: 0.5 / VISITOR_STEPS,
        repeat: VISITOR_STEPS * 2 - 1,
        yoyo: true,
        ease: 'sine.inOut',
      },
      0,
    );
    walkRef.current = walk.scrollTrigger!;
    return () => {
      walkRef.current = null;
    };
  });
  // Another choice makes another length of queue, and only the page knows how long
  // oxlint-disable-next-line react/exhaustive-effect-dependencies
  useEffect(() => walkRef.current?.refresh(), [filters]);

  const toggleFilter = (filter: ShowFilter, isOn: boolean) => {
    const nextFilters = new Set(filters);
    if (isOn) {
      nextFilters.add(filter);
    } else {
      nextFilters.delete(filter);
    }
    setFilters(nextFilters);
    trackRef.current!.scrollLeft = 0;
  };

  return (
    <section
      ref={sceneRef}
      aria-labelledby="finder-title"
      className={`${GROUND.YELLOW} show-finder`}
    >
      <div className="show-finder-text">
        <h2 id="finder-title" className="display">
          Only the ones <span>you'd go to.</span>
        </h2>
        <p className="show-finder-note">
          These shows are examples, and in them today is {EXAMPLE_TODAY}.
        </p>
        <fieldset className="show-finder-filters">
          <legend className="sr-only">Show only</legend>
          {SHOW_FILTERS.map(({ filter, label }) => (
            <Switch
              key={filter}
              isOn={filters.has(filter)}
              onChange={(isOn) => toggleFilter(filter, isOn)}
            >
              {label}
            </Switch>
          ))}
        </fieldset>
        <output className="show-finder-summary">{queueSummary(queue)}</output>
      </div>
      <p className="sr-only">
        Nine people stand in a queue, and each holds up the poster of a show. The soonest show is in
        front. You look at them, in pink.
      </p>
      <div className="queue">
        <div aria-hidden className="pavement" />
        <div ref={trackRef} className="queue-track">
          <ShowQueue shows={queue} ground={GROUND.YELLOW} />
          {showUnderReason && (
            <b
              aria-hidden
              className="tag queue-reason"
              style={{ '--place': showUnderReason.place } as CSSProperties}
            >
              {filteredOutReason(filters)}
            </b>
          )}
        </div>
        <span aria-hidden className="queue-visitor">
          <b className="tag">You, just looking</b>
          <Person />
        </span>
      </div>
    </section>
  );
};

const raisePosters = (zone: HTMLElement, scrub: SceneScreen['scrub']): void => {
  gsap.fromTo(
    zone.querySelectorAll('.poster-holder'),
    { yPercent: 24, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      stagger: 0.1,
      scrollTrigger: { trigger: zone, start: 'top 95%', end: 'bottom bottom', scrub },
    },
  );
};

/** Their places count, and not where they are on their way there. */
const queueWidth = (zone: HTMLElement): number => {
  const list = zone.querySelector<HTMLElement>('.shows')!;
  const shown = list.querySelectorAll<HTMLElement>('[data-filtered-out="false"]');
  return list.offsetLeft + shown.length * shown[0]!.offsetWidth;
};
