import type { ValueOf } from '@/common/types/value-of';

export const INK = {
  YELLOW: '#f8b617',
  AMBER: '#ffb84d',
  OCHRE: '#e09a10',
  RED: '#e5371f',
  PINK: '#ff3d7f',
  DARK_PINK: '#d4205f',
  VIOLET: '#8020e4',
  DARK_VIOLET: '#3d0c8c',
  LILAC: '#cda8ff',
  MAROON: '#5c1537',
  BLUE: '#2440e0',
  DARK_BLUE: '#14248a',
  TEAL: '#0f7f8c',
  PAPER: '#f8f3ea',
  BLACK: '#0a090b',
  DARK_GREY: '#232026',
} as const;
export type Ink = ValueOf<typeof INK>;
