'use client';

import { useEffect, useState } from 'react';

/** Starts over each time it runs. */
export const useHasElapsed = (milliseconds: number, isRunning: boolean): boolean => {
  const [hasElapsed, setHasElapsed] = useState(false);
  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const timer = setTimeout(() => setHasElapsed(true), milliseconds);
    return () => {
      clearTimeout(timer);
      setHasElapsed(false);
    };
  }, [milliseconds, isRunning]);
  return isRunning && hasElapsed;
};
