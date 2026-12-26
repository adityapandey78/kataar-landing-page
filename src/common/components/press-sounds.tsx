'use client';

import { useEffect } from 'react';
import { listenForPresses } from '@/common/helpers/sound';

export const PressSounds = () => {
  useEffect(listenForPresses, []);
  return null;
};
