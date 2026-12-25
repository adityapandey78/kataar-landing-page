'use client';
import { useEffect, useState } from 'react';

/** Whether something has been on screen, or running, for so long. Starts over when it stops. */
export function useAfter(milliseconds: number, running = true): boolean {
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setPassed(true), milliseconds);
    return () => {
      clearTimeout(timer);
      setPassed(false);
    };
  }, [milliseconds, running]);
  return running && passed;
}
