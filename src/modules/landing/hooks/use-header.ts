'use client';

import { useEffect, useState } from 'react';
import { firstGroundOf, type Ground, GROUNDS } from '@/modules/landing/helpers/grounds';

const SECTIONS = GROUNDS.map((ground) => `:is(main, main > *, main > .hold > section, .foot > *).${ground}`).join();
/** The middle of the header, in pixels from the top. */
const MIDDLE = 28;
/** A finger that rests trembles. */
const TREMBLE = 6;

/** What the header stands over: the colour of the section under its middle. */
export function useGroundUnder(path: string): Ground {
  const [ground, setGround] = useState(() => firstGroundOf(path));
  useEffect(() => {
    const sections = [...document.querySelectorAll(SECTIONS)];
    let observer: IntersectionObserver | undefined;
    const watch = () => {
      const under = new Set<Element>();
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (isIntersecting) under.add(target);
            else under.delete(target);
          }
          // A scene inside a held one is the one to see
          const top = sections.findLast((section) => under.has(section));
          setGround(GROUNDS.find((name) => top?.classList.contains(name)) ?? firstGroundOf(path));
        },
        { rootMargin: `${-MIDDLE}px 0px ${MIDDLE + 1 - innerHeight}px 0px` },
      );
      for (const section of sections) observer.observe(section);
    };
    watch();
    addEventListener('resize', watch);
    return () => {
      removeEventListener('resize', watch);
      observer?.disconnect();
    };
  }, [path]);
  return ground;
}

/** Whether the page has left its top, and whether it goes down: a phone needs the room of the header then. */
export function useWayDown(): { away: boolean; down: boolean } {
  const [way, setWay] = useState({ away: false, down: false });
  useEffect(() => {
    let last = scrollY;
    const look = () => {
      if (Math.abs(scrollY - last) < TREMBLE) return;
      const [away, down] = [scrollY > TREMBLE, scrollY > last && scrollY > MIDDLE * 2];
      last = scrollY;
      setWay((before) => (before.away === away && before.down === down ? before : { away, down }));
    };
    addEventListener('scroll', look, { passive: true });
    return () => removeEventListener('scroll', look);
  }, []);
  return way;
}
