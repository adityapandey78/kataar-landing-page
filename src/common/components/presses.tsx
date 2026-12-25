'use client';
import { useEffect } from 'react';
import { listenForPresses } from '@/common/helpers/sound';

/** The soft click of every button, on both pages. Stands once in the root layout. */
export function Presses() {
  useEffect(listenForPresses, []);
  return null;
}
