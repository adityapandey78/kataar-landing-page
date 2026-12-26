'use client';

import { createContext, use } from 'react';
import type { ShowName } from '@/modules/organizers/types/hooks';

export const ShowNameContext = createContext<ShowName | null>(null);

export const useShowName = (): ShowName => {
  const showName = use(ShowNameContext);
  if (!showName) {
    throw new Error('useShowName needs a ShowNameProvider above it');
  }
  return showName;
};
