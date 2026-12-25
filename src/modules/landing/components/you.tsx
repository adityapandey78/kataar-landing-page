'use client';

import { createContext, type ReactNode, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { keepInTab, keptInTab } from '@/common/helpers/tab-store';
import { FIRST_PLACE } from '@/modules/landing/constants';
import { aheadAt, HOP_MS, hurried, type Place, readPlace } from '@/modules/landing/helpers/place';

const KEY = 'example-place';

interface You {
  /** How many are ahead of the visitor in the example queue. */
  ahead: number;
  /** How often the queue took a step. */
  moved: number;
  /** The visitor is at the counter. */
  turn: boolean;
  /** The seat they have paid for, with pretend money. */
  seat: number | null;
  /** Lets some time pass in the queue. */
  hurry(by: number): void;
  /** The place out of the draw, unless the queue has come further already. */
  arrive(place: number): void;
  step(): void;
  takeTurn(): void;
  sit(seat: number | null): void;
}

const YouContext = createContext<You | null>(null);

export function useYou(): You {
  const you = use(YouContext);
  if (!you) throw new Error('useYou needs a YouProvider above it');
  return you;
}

/** The visitor's place in the example queue. The tab keeps it, and it moves by the clock: closing the page changes nothing, which is what the page is about. */
export function YouProvider({ children }: { children: ReactNode }) {
  const place = useRef<Place>({ ahead: FIRST_PLACE, since: 0 });
  const placed = useRef(false);
  const [ahead, setAhead] = useState(FIRST_PLACE);
  const [moved, setMoved] = useState(0);
  const [turn, setTurn] = useState(false);
  const [seat, sit] = useState<number | null>(null);

  const step = useCallback(() => setMoved((times) => times + 1), []);
  const put = useCallback(
    (next: Place) => {
      place.current = next;
      keepInTab(KEY, JSON.stringify(next));
      setAhead(aheadAt(next, Date.now()));
      step();
    },
    [step],
  );

  useEffect(() => {
    const found = requestAnimationFrame(() => put(readPlace(keptInTab(KEY)) ?? { ahead: FIRST_PLACE, since: Date.now() }));
    const catchUp = () => {
      setAhead(aheadAt(place.current, Date.now()));
      step();
    };
    // One goes in while the visitor reads the first words. After that the queue waits for them.
    const first = setTimeout(catchUp, HOP_MS + 100);

    let title: string | null = null;
    let counting: ReturnType<typeof setInterval> | undefined;
    const lookAway = () => {
      clearInterval(counting);
      if (document.visibilityState === 'hidden') {
        title ??= document.title;
        counting = setInterval(() => {
          document.title = `Example queue: ${aheadAt(place.current, Date.now())} ahead`;
        }, HOP_MS);
        return;
      }
      if (title !== null) document.title = title;
      title = null;
      catchUp();
    };
    document.addEventListener('visibilitychange', lookAway);
    return () => {
      cancelAnimationFrame(found);
      clearTimeout(first);
      clearInterval(counting);
      document.removeEventListener('visibilitychange', lookAway);
    };
  }, [put, step]);

  // Never new ones: whoever watches the page with them would start over with every step
  const acts = useMemo(
    () => ({
      hurry: (by: number) => put(hurried(place.current, by, Date.now())),
      arrive: (drawn: number) => {
        const first = !placed.current && aheadAt(place.current, Date.now()) >= drawn;
        placed.current = true;
        if (first) put({ ahead: drawn - 1, since: Date.now() });
        else step();
      },
      step,
      takeTurn: () => setTurn(true),
      sit,
    }),
    [put, step],
  );
  const you = useMemo(() => ({ ahead, moved, turn, seat, ...acts }), [ahead, moved, turn, seat, acts]);
  return <YouContext value={you}>{children}</YouContext>;
}
