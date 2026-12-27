'use client';

import { useEffect, useState } from 'react';
import { GROUND, type Ground } from '@/common/constants/ground';
import { ROUTE } from '@/common/constants/routes';

const GROUNDS = Object.values(GROUND);
const SECTIONS = GROUNDS.map(
  (ground) => `:is(main, main > *, main > .pinned > section, .site-footer > *).${ground}`,
).join();
const HEADER_MIDDLE_PX = 28;

const FIRST_GROUND: Readonly<Record<string, Ground>> = {
  [ROUTE.BUYERS]: GROUND.VIOLET,
  [ROUTE.EVERYTHING]: GROUND.VIOLET,
  [ROUTE.SOON]: GROUND.YELLOW,
  [ROUTE.HELP]: GROUND.PINK,
};
const firstGroundOf = (path: string): Ground => FIRST_GROUND[path] ?? GROUND.BLACK;

export const useGroundUnderHeader = (path: string): { ground: Ground; isOverFirst: boolean } => {
  const [under, setUnder] = useState({ ground: firstGroundOf(path), isOverFirst: true });
  useEffect(() => {
    const sections = [...document.querySelectorAll(SECTIONS)];
    let observer: IntersectionObserver | undefined;
    const observeHeaderLine = () => {
      const sectionsUnderHeader = new Set<Element>();
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (isIntersecting) {
              sectionsUnderHeader.add(target);
            } else {
              sectionsUnderHeader.delete(target);
            }
          }
          // Of a scene inside a pinned one, the inner one is to be seen
          const topmost = sections.findLast((section) => sectionsUnderHeader.has(section));
          setUnder({
            ground:
              GROUNDS.find((name) => topmost?.classList.contains(name)) ?? firstGroundOf(path),
            isOverFirst: !topmost || topmost === sections[0],
          });
        },
        { rootMargin: `${-HEADER_MIDDLE_PX}px 0px ${HEADER_MIDDLE_PX + 1 - innerHeight}px 0px` },
      );
      for (const section of sections) {
        observer.observe(section);
      }
    };
    observeHeaderLine();
    addEventListener('resize', observeHeaderLine);
    return () => {
      removeEventListener('resize', observeHeaderLine);
      observer?.disconnect();
    };
  }, [path]);
  return under;
};
