'use client';

import { useEffect, useEffectEvent } from 'react';

export const useInterval = (
  milliseconds: number,
  isRunning: boolean,
  callback: () => void,
): void => {
  const handleTick = useEffectEvent(callback);
  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const timer = setInterval(() => handleTick(), milliseconds);
    return () => clearInterval(timer);
  }, [milliseconds, isRunning]);
};
