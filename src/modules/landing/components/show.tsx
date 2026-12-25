'use client';

import { createContext, type ReactNode, use, useEffect, useMemo, useState } from 'react';
import { SHOW } from '@/modules/landing/constants';

/** The art waits for a pause in typing, or there would be another poster with every letter. */
const SETTLE_MS = 420;

interface Show {
  /** What stands in the field. Null until somebody touches it. */
  typed: string | null;
  /** As shown: what the visitor typed, or the example. */
  name: string;
  /** What the poster is drawn from. */
  seed: string;
  type(name: string): void;
}

const ShowContext = createContext<Show | null>(null);

export function useShow(): Show {
  const show = use(ShowContext);
  if (!show) throw new Error('useShow needs a ShowProvider above it');
  return show;
}

/** The show a visitor names at the top of the page is on stage at the end of it. */
export function ShowProvider({ children }: { children: ReactNode }) {
  const [typed, setTyped] = useState<string | null>(null);
  const [seed, setSeed] = useState(SHOW.id);
  const own = typed?.trim();
  const name = own || SHOW.name;
  useEffect(() => {
    const timer = setTimeout(() => setSeed(own || SHOW.id), SETTLE_MS);
    return () => clearTimeout(timer);
  }, [own]);
  const show = useMemo(
    () => ({
      typed,
      name,
      seed,
      type: setTyped,
    }),
    [typed, name, seed],
  );
  return <ShowContext value={show}>{children}</ShowContext>;
}
