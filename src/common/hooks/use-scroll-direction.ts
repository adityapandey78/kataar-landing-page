'use client';

import { useEffect, useState } from 'react';

/** A finger that rests trembles. */
const MIN_MOVE_PX = 6;
const HEADER_HEIGHT_PX = 56;

export const useScrollDirection = (): { isScrolled: boolean; isGoingDown: boolean } => {
  const [scroll, setScroll] = useState({ isScrolled: false, isGoingDown: false });
  useEffect(() => {
    let lastY = scrollY;
    const handleScroll = () => {
      if (Math.abs(scrollY - lastY) < MIN_MOVE_PX) {
        return;
      }
      const isScrolled = scrollY > MIN_MOVE_PX;
      const isGoingDown = scrollY > lastY && scrollY > HEADER_HEIGHT_PX;
      lastY = scrollY;
      setScroll((before) =>
        before.isScrolled === isScrolled && before.isGoingDown === isGoingDown
          ? before
          : { isScrolled, isGoingDown },
      );
    };
    addEventListener('scroll', handleScroll, { passive: true });
    return () => removeEventListener('scroll', handleScroll);
  }, []);
  return scroll;
};
