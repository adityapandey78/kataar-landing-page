'use client';

import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { COMEDY_SHOW } from '@/common/constants/example-shows';
import { ShowNameContext } from '@/modules/organizers/hooks/use-show-name';

/** The poster waits for a pause in typing, or there would be another one with every letter. */
const TYPING_PAUSE_MS = 420;

export const ShowNameProvider = ({ children }: { children: ReactNode }) => {
  const [typedName, setTypedName] = useState<string | null>(null);
  const [posterSeed, setPosterSeed] = useState(COMEDY_SHOW.id);
  const visitorName = typedName?.trim();
  const name = visitorName || COMEDY_SHOW.name;
  useEffect(() => {
    const timer = setTimeout(() => setPosterSeed(visitorName || COMEDY_SHOW.id), TYPING_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [visitorName]);
  const showName = useMemo(
    () => ({ typedName, name, posterSeed, setTypedName }),
    [typedName, name, posterSeed],
  );
  return <ShowNameContext value={showName}>{children}</ShowNameContext>;
};
