import { useEffect, useEffectEvent } from 'react';

/** Says each time another section (`data-stop`) comes to the middle of the screen. */
export function useStops(onStop: (section: HTMLElement) => void): void {
  const stop = useEffectEvent(onStop);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const here = entries.find(({ isIntersecting }) => isIntersecting)?.target;
        if (here instanceof HTMLElement) stop(here);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const section of document.querySelectorAll('[data-stop]')) observer.observe(section);
    return () => observer.disconnect();
  }, []);
}
